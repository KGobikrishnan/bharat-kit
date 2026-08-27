/**
 * Bharat-Kit TypeScript Type Definitions
 */

// =======================
// Aadhaar Types
// =======================
export interface AadhaarValidationResult {
  isValid: boolean;
  error?: string;
  formatted?: string;
  masked?: string;
}

// =======================
// PAN Types
// =======================
export type PANEntityType =
  | 'Individual'
  | 'Company'
  | 'HUF'
  | 'Firm'
  | 'Association of Persons (AOP)'
  | 'Body of Individuals (BOI)'
  | 'Trust'
  | 'Artificial Juridical Person'
  | 'Local Authority'
  | 'Government';

export interface PANValidationResult {
  isValid: boolean;
  error?: string;
  pan?: string;
  entityType?: PANEntityType;
  isIndividual?: boolean;
}

// =======================
// GST Types
// =======================
export interface GSTValidationResult {
  isValid: boolean;
  error?: string;
  gstin?: string;
  stateCode?: string;
  stateName?: string;
  pan?: string;
  entityNumber?: string;
  checksum?: string;
}

export interface GSTCalculationResult {
  baseAmount: number;
  rate: number;
  gstAmount: number;
  totalAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  mode: 'inclusive' | 'exclusive';
}

export interface GSTCalculationOptions {
  isInterState?: boolean;
  mode?: 'inclusive' | 'exclusive';
}

// =======================
// IFSC Types
// =======================
export interface IFSCValidationResult {
  isValid: boolean;
  error?: string;
  code?: string;
  bankCode?: string;
  bankName?: string;
  branchCode?: string;
}

// =======================
// Phone Types
// =======================
export interface PhoneValidationResult {
  isValid: boolean;
  error?: string;
  phone?: string;
  formatted?: string;
  operator?: string;
  circle?: string;
}

export interface FormatPhoneOptions {
  prefix?: '+91' | '0' | 'none';
  spaced?: boolean;
}

// =======================
// Pincode Types
// =======================
export interface PincodeValidationResult {
  isValid: boolean;
  error?: string;
  pincode?: string;
  zone?: string;
  stateName?: string;
}

// =======================
// Voter ID Types
// =======================
export interface VoterIDValidationResult {
  isValid: boolean;
  error?: string;
  voterId?: string;
}

// =======================
// Formatter Options
// =======================
export interface FormatINROptions {
  /**
   * Whether to include the currency symbol ₹
   * @default true
   */
  symbol?: boolean;
  /**
   * Number of decimal places
   * @default 2
   */
  decimals?: number;
  /**
   * Compact format representation: 'lakh', 'crore', 'auto', or 'none'
   * @default 'none'
   */
  compact?: 'lakh' | 'crore' | 'auto' | 'none';
  /**
   * Short unit notation ('Cr', 'L') vs full notation ('Crore', 'Lakh')
   * @default false
   */
  shortUnit?: boolean;
}

export type SupportedLanguage = 'en' | 'hi' | 'ta' | 'ml' | 'te' | 'kn';

export interface ToWordsOptions {
  /**
   * Language for number to words
   * @default 'en'
   */
  language?: SupportedLanguage;
  /**
   * Append currency text (e.g. "Rupees ... Only")
   * @default true
   */
  currency?: boolean;
}

export type DateFormatPattern =
  | 'DD-MM-YYYY'
  | 'DD/MM/YYYY'
  | 'YYYY-MM-DD'
  | 'DD MMM YYYY'
  | 'DD MMMM YYYY';

export interface FormatDateOptions {
  /**
   * Date format pattern
   * @default 'DD-MM-YYYY'
   */
  pattern?: DateFormatPattern;
  /**
   * Language for month names
   * @default 'en'
   */
  language?: SupportedLanguage;
}
