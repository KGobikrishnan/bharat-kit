import { GSTValidationResult } from '../types';
import { validatePAN } from './pan';

/**
 * 2-digit Indian State/UT GST Codes
 */
export const GST_STATE_CODES: Record<string, string> = {
  '01': 'Jammu and Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '26': 'Dadra and Nagar Haveli and Daman and Diu',
  '27': 'Maharashtra',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman and Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh',
  '97': 'Other Territory',
  '99': 'Centre Jurisdiction',
};

const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

/**
 * Calculate/verify GST checksum character using Mod 36 algorithm
 */
export function verifyGSTChecksum(gstin: string): boolean {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let factor = 1;
  let sum = 0;
  const checkChar = gstin[14];

  for (let i = 0; i < 14; i++) {
    const codePoint = chars.indexOf(gstin[i]);
    if (codePoint === -1) return false;
    let digit = factor * codePoint;
    factor = factor === 2 ? 1 : 2;
    digit = Math.floor(digit / 36) + (digit % 36);
    sum += digit;
  }

  const remainder = sum % 36;
  const calculatedCode = (36 - remainder) % 36;
  const calculatedChar = chars[calculatedCode];

  return calculatedChar === checkChar;
}

/**
 * Validates a 15-character Indian Goods and Services Tax Identification Number (GSTIN)
 * Format: [State Code(2)][PAN(10)][Entity Code(1)][Z][Checksum(1)]
 */
export function validateGST(gstin: string): GSTValidationResult {
  if (!gstin || typeof gstin !== 'string') {
    return { isValid: false, error: 'GSTIN is required and must be a string' };
  }

  const normalized = gstin.trim().toUpperCase();

  if (normalized.length !== 15) {
    return {
      isValid: false,
      error: `GSTIN must be exactly 15 characters (received ${normalized.length})`,
    };
  }

  if (!GST_REGEX.test(normalized)) {
    return {
      isValid: false,
      error: 'Invalid GSTIN format. Expected: 2-digit state code + 10-char PAN + 1 entity char + "Z" + 1 checksum char',
    };
  }

  const stateCode = normalized.slice(0, 2);
  const stateName = GST_STATE_CODES[stateCode];

  if (!stateName) {
    return {
      isValid: false,
      error: `Invalid state code '${stateCode}' in GSTIN`,
    };
  }

  const pan = normalized.slice(2, 12);
  const panValidation = validatePAN(pan);
  if (!panValidation.isValid) {
    return {
      isValid: false,
      error: `Invalid embedded PAN (${pan}) in GSTIN: ${panValidation.error}`,
    };
  }

  const checksumValid = verifyGSTChecksum(normalized);
  if (!checksumValid) {
    return {
      isValid: false,
      error: 'Invalid GST checksum digit (Mod 36 check failed)',
    };
  }

  return {
    isValid: true,
    gstin: normalized,
    stateCode,
    stateName,
    pan,
    entityNumber: normalized[12],
    checksum: normalized[14],
  };
}

/**
 * Get state name directly from GST state code or GSTIN
 */
export function getGSTState(input: string): string | undefined {
  if (!input) return undefined;
  const code = input.trim().slice(0, 2);
  return GST_STATE_CODES[code];
}
