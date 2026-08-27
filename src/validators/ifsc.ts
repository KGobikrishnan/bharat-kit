import { IFSCValidationResult } from '../types';

/**
 * Top Indian Bank 4-letter prefixes for offline validation & name mapping
 */
export const MAJOR_BANKS: Record<string, string> = {
  SBIN: 'State Bank of India',
  HDFC: 'HDFC Bank',
  ICIC: 'ICICI Bank',
  UTIB: 'Axis Bank',
  PUNB: 'Punjab National Bank',
  BARB: 'Bank of Baroda',
  KKBK: 'Kotak Mahindra Bank',
  CNRB: 'Canara Bank',
  UBIN: 'Union Bank of India',
  IBKL: 'IDBI Bank',
  IDFB: 'IDFC FIRST Bank',
  YESB: 'Yes Bank',
  INDB: 'IndusInd Bank',
  BKID: 'Bank of India',
  CBIN: 'Central Bank of India',
  IOBA: 'Indian Overseas Bank',
  MAHB: 'Bank of Maharashtra',
  PSIB: 'Punjab & Sind Bank',
  UCOB: 'UCO Bank',
  CORP: 'Corporation Bank',
  ANDB: 'Andhra Bank',
  ALLA: 'Allahabad Bank',
  SYNB: 'Syndicate Bank',
  VIJB: 'Vijaya Bank',
  KVBL: 'Karur Vysya Bank',
  TMBL: 'Tamilnad Mercantile Bank',
  SIBL: 'South Indian Bank',
  FDRL: 'Federal Bank',
  CSBK: 'CSB Bank',
  RBLN: 'RBL Bank',
  DCBL: 'DCB Bank',
  AUBL: 'AU Small Finance Bank',
  ESFB: 'Equitas Small Finance Bank',
  UJJV: 'Ujjivan Small Finance Bank',
  PYTM: 'Paytm Payments Bank',
  AIRP: 'Airtel Payments Bank',
  IPOS: 'India Post Payments Bank',
  JAKA: 'Jammu & Kashmir Bank',
  BDBL: 'Bandhan Bank',
};

const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

/**
 * Validates an Indian Financial System Code (IFSC)
 * Format: 11 characters
 * - First 4 characters: Alphabetic (Bank Code)
 * - 5th character: '0' (Reserved for future use)
 * - Last 6 characters: Alphanumeric (Branch Code)
 */
export function validateIFSC(code: string): IFSCValidationResult {
  if (!code || typeof code !== 'string') {
    return { isValid: false, error: 'IFSC is required and must be a string' };
  }

  const normalized = code.trim().toUpperCase();

  if (normalized.length !== 11) {
    return {
      isValid: false,
      error: `IFSC must be exactly 11 characters (received ${normalized.length})`,
    };
  }

  if (normalized[4] !== '0') {
    return {
      isValid: false,
      error: `5th character of IFSC must be '0' (received '${normalized[4]}')`,
    };
  }

  if (!IFSC_REGEX.test(normalized)) {
    return {
      isValid: false,
      error: 'Invalid IFSC format. Expected 4 letters + 0 + 6 alphanumeric characters (e.g. SBIN0001234, HDFC0000128)',
    };
  }

  const bankCode = normalized.slice(0, 4);
  const branchCode = normalized.slice(5);
  const bankName = MAJOR_BANKS[bankCode];

  return {
    isValid: true,
    code: normalized,
    bankCode,
    bankName,
    branchCode,
  };
}

/**
 * Extract bank name from IFSC if recognized
 */
export function getBankNameFromIFSC(ifsc: string): string | undefined {
  if (!ifsc || ifsc.length < 4) return undefined;
  const bankCode = ifsc.trim().toUpperCase().slice(0, 4);
  return MAJOR_BANKS[bankCode];
}
