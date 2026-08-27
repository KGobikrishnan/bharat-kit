import { PhoneValidationResult, FormatPhoneOptions } from '../types';

/**
 * Common telecom operator / circle prefix mapping heuristics in India
 */
const TELECOM_SERIES_PREFIXES: Record<string, { operator: string }> = {
  '98': { operator: 'Airtel / Vodafone-Idea' },
  '99': { operator: 'Airtel / Vodafone-Idea' },
  '97': { operator: 'Airtel / Vodafone-Idea' },
  '96': { operator: 'Airtel / Jio' },
  '95': { operator: 'Airtel / Vodafone-Idea' },
  '94': { operator: 'BSNL' },
  '93': { operator: 'Reliance Jio' },
  '92': { operator: 'Tata / BSNL' },
  '91': { operator: 'BSNL / Airtel' },
  '90': { operator: 'Airtel / Vodafone-Idea' },
  '89': { operator: 'Reliance Jio' },
  '88': { operator: 'Airtel / Vodafone-Idea' },
  '87': { operator: 'Airtel / Vodafone-Idea' },
  '86': { operator: 'Airtel / Vodafone-Idea' },
  '85': { operator: 'Airtel / BSNL' },
  '84': { operator: 'Airtel / Vodafone-Idea' },
  '83': { operator: 'Reliance Jio / Vodafone-Idea' },
  '82': { operator: 'Reliance Jio / Airtel' },
  '81': { operator: 'Reliance Jio / Vodafone-Idea' },
  '80': { operator: 'Reliance Jio / Airtel' },
  '79': { operator: 'Reliance Jio' },
  '78': { operator: 'Airtel / Vodafone-Idea' },
  '77': { operator: 'Reliance Jio / Airtel' },
  '76': { operator: 'Reliance Jio / Airtel' },
  '75': { operator: 'Reliance Jio / Airtel' },
  '74': { operator: 'Reliance Jio / Airtel' },
  '73': { operator: 'Reliance Jio / Airtel' },
  '72': { operator: 'Reliance Jio / Airtel' },
  '70': { operator: 'Reliance Jio / Airtel' },
  '63': { operator: 'Reliance Jio' },
  '62': { operator: 'Reliance Jio' },
};

/**
 * Normalizes an Indian phone number to standard 10 digits
 */
export function normalizePhone(phone: string): string {
  let cleaned = String(phone).replace(/[^\d+]/g, '');

  if (cleaned.startsWith('+91')) {
    cleaned = cleaned.slice(3);
  } else if (cleaned.startsWith('91') && cleaned.length === 12) {
    cleaned = cleaned.slice(2);
  } else if (cleaned.startsWith('0') && cleaned.length === 11) {
    cleaned = cleaned.slice(1);
  }

  return cleaned;
}

/**
 * Formats a phone number with custom prefix and spacing
 */
export function formatPhone(phone: string, options: FormatPhoneOptions = {}): string {
  const { prefix = '+91', spaced = true } = options;
  const digits = normalizePhone(phone);

  if (digits.length !== 10) return phone;

  const part1 = digits.slice(0, 5);
  const part2 = digits.slice(5);

  const formattedDigits = spaced ? `${part1} ${part2}` : digits;

  if (prefix === '+91') {
    return `+91 ${formattedDigits}`;
  } else if (prefix === '0') {
    return `0${formattedDigits}`;
  }

  return formattedDigits;
}

/**
 * Validates an Indian Mobile Number
 * Accepts: 10 digits starting with 6, 7, 8, or 9
 * Handles prefixes like +91, 91, 0, spaces, and dashes
 */
export function validatePhone(phone: string | number): PhoneValidationResult {
  if (phone === null || phone === undefined) {
    return { isValid: false, error: 'Phone number is required' };
  }

  const raw = String(phone).trim();
  const cleaned = normalizePhone(raw);

  if (!/^\d+$/.test(cleaned)) {
    return { isValid: false, error: 'Phone number must contain only numeric digits' };
  }

  if (cleaned.length !== 10) {
    return {
      isValid: false,
      error: `Indian mobile number must be 10 digits (received ${cleaned.length})`,
    };
  }

  const firstDigit = cleaned[0];
  if (!['6', '7', '8', '9'].includes(firstDigit)) {
    return {
      isValid: false,
      error: `Indian mobile number must start with 6, 7, 8, or 9 (starts with ${firstDigit})`,
    };
  }

  // Reject all repeating numbers like 9999999999
  if (/^(\d)\1{9}$/.test(cleaned)) {
    return {
      isValid: false,
      error: 'Invalid phone number (all repeating digits)',
    };
  }

  const prefix2 = cleaned.slice(0, 2);
  const info = TELECOM_SERIES_PREFIXES[prefix2];

  return {
    isValid: true,
    phone: cleaned,
    formatted: formatPhone(cleaned, { prefix: '+91', spaced: true }),
    operator: info?.operator || 'Indian Telecom Network',
  };
}
