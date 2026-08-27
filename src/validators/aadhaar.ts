import { AadhaarValidationResult } from '../types';

/**
 * Verhoeff algorithm multiplication table (d)
 */
const dTable: number[][] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

/**
 * Verhoeff algorithm permutation table (p)
 */
const pTable: number[][] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

/**
 * Validates a number string using the Verhoeff algorithm checksum
 */
export function validateVerhoeff(numStr: string): boolean {
  let c = 0;
  const reversedArray = numStr.split('').reverse().map(Number);

  for (let i = 0; i < reversedArray.length; i++) {
    const digit = reversedArray[i];
    if (isNaN(digit)) return false;
    c = dTable[c][pTable[i % 8][digit]];
  }

  return c === 0;
}

/**
 * Formats a 12-digit Aadhaar number with space separators: "XXXX XXXX XXXX"
 */
export function formatAadhaar(aadhaar: string): string {
  const cleaned = aadhaar.replace(/\D/g, '').slice(0, 12);
  const parts = [];
  for (let i = 0; i < cleaned.length; i += 4) {
    parts.push(cleaned.slice(i, i + 4));
  }
  return parts.join(' ');
}

/**
 * Formats an Aadhaar number with masking: "XXXX-XXXX-1234" or "XXXX XXXX 1234"
 */
export function maskAadhaar(aadhaar: string, separator: ' ' | '-' = ' '): string {
  const cleaned = aadhaar.replace(/\D/g, '');
  if (cleaned.length < 4) return cleaned;
  const last4 = cleaned.slice(-4);
  return `XXXX${separator}XXXX${separator}${last4}`;
}

/**
 * Validates a 12-digit Indian Aadhaar number
 * Uses format checks (cannot start with 0 or 1, exactly 12 digits, no trivial sequences) and the Verhoeff checksum algorithm.
 */
export function validateAadhaar(aadhaar: string | number): AadhaarValidationResult {
  if (aadhaar === null || aadhaar === undefined) {
    return { isValid: false, error: 'Aadhaar number is required' };
  }

  const cleaned = String(aadhaar).replace(/[\s-]/g, '');

  if (!/^\d+$/.test(cleaned)) {
    return { isValid: false, error: 'Aadhaar number must contain only digits' };
  }

  if (cleaned.length !== 12) {
    return {
      isValid: false,
      error: `Aadhaar number must be exactly 12 digits (received ${cleaned.length})`,
    };
  }

  // Aadhaar cannot start with 0 or 1
  if (cleaned[0] === '0' || cleaned[0] === '1') {
    return {
      isValid: false,
      error: 'Aadhaar number cannot start with 0 or 1',
    };
  }

  // Reject obvious repeated digits (e.g. 222222222222)
  if (/^(\d)\1{11}$/.test(cleaned)) {
    return {
      isValid: false,
      error: 'Aadhaar number cannot contain all identical digits',
    };
  }

  // Verhoeff checksum algorithm check
  const isValidChecksum = validateVerhoeff(cleaned);
  if (!isValidChecksum) {
    return {
      isValid: false,
      error: 'Invalid Aadhaar checksum (Verhoeff check failed)',
    };
  }

  return {
    isValid: true,
    formatted: formatAadhaar(cleaned),
    masked: maskAadhaar(cleaned),
  };
}
