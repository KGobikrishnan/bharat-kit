import { FormatINROptions } from '../types';

/**
 * Custom locale-independent Indian number comma grouping
 * e.g. 12345678 -> "1,23,45,678"
 */
export function formatIndianNumberGrouping(integerStr: string): string {
  const isNegative = integerStr.startsWith('-');
  const rawDigits = isNegative ? integerStr.slice(1) : integerStr;

  if (rawDigits.length <= 3) {
    return integerStr;
  }

  const lastThree = rawDigits.slice(-3);
  const remaining = rawDigits.slice(0, -3);

  // Group the remaining in pairs of 2 from right to left
  const pairs = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  const formatted = `${pairs},${lastThree}`;

  return isNegative ? `-${formatted}` : formatted;
}

/**
 * Formats a number into Indian Rupee (INR) representation
 *
 * Examples:
 * formatINR(12345678) => "₹1,23,45,678.00"
 * formatINR(12345678, { decimals: 0 }) => "₹1,23,45,678"
 * formatINR(1250000, { compact: 'auto' }) => "₹12.50 Lakh"
 * formatINR(12500000, { compact: 'auto', shortUnit: true }) => "₹1.25 Cr"
 */
export function formatINR(
  amount: number | string,
  options: FormatINROptions = {}
): string {
  if (amount === null || amount === undefined || amount === '') {
    return '';
  }

  const num = typeof amount === 'string' ? parseFloat(amount.replace(/,/g, '')) : amount;

  if (isNaN(num)) {
    return '';
  }

  const {
    symbol = true,
    decimals = 2,
    compact = 'none',
    shortUnit = false,
  } = options;

  const prefix = symbol ? '₹' : '';
  const isNegative = num < 0;
  const absNum = Math.abs(num);

  // Compact notation handling
  if (compact !== 'none') {
    let divisor = 1;
    let unit = '';

    if (compact === 'crore' || (compact === 'auto' && absNum >= 10000000)) {
      divisor = 10000000;
      unit = shortUnit ? 'Cr' : 'Crore';
    } else if (compact === 'lakh' || (compact === 'auto' && absNum >= 100000)) {
      divisor = 100000;
      unit = shortUnit ? 'L' : 'Lakh';
    } else if (compact === 'auto' && absNum >= 1000) {
      divisor = 1000;
      unit = shortUnit ? 'K' : 'Thousand';
    }

    if (divisor > 1) {
      const compactVal = (absNum / divisor).toFixed(decimals);
      // Remove trailing zeroes if requested or naturally
      const formattedNum = parseFloat(compactVal).toFixed(decimals);
      const sign = isNegative ? '-' : '';
      return `${sign}${prefix}${formattedNum} ${unit}`.trim();
    }
  }

  const fixedStr = absNum.toFixed(decimals);
  const [intPart, decPart] = fixedStr.split('.');

  const groupedInt = formatIndianNumberGrouping(intPart);
  const result = decPart !== undefined && decimals > 0
    ? `${groupedInt}.${decPart}`
    : groupedInt;

  const sign = isNegative ? '-' : '';
  return `${sign}${prefix}${result}`;
}

/**
 * Parses an INR formatted string back to raw number
 * e.g. "₹1,23,45,678.50" => 12345678.50
 * e.g. "1.5 Cr" => 15000000
 */
export function parseINR(formattedStr: string): number {
  if (!formattedStr || typeof formattedStr !== 'string') return 0;

  const clean = formattedStr.trim();
  const lower = clean.toLowerCase();

  let multiplier = 1;
  if (lower.includes('cr') || lower.includes('crore')) {
    multiplier = 10000000;
  } else if (lower.includes('l') || lower.includes('lakh')) {
    multiplier = 100000;
  } else if (lower.includes('k') || lower.includes('thousand')) {
    multiplier = 1000;
  }

  const numericPart = clean.replace(/[₹,a-zA-Z\s]/g, '');
  const parsed = parseFloat(numericPart);

  if (isNaN(parsed)) return 0;
  return parsed * multiplier;
}
