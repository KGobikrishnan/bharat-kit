import { describe, it, expect } from 'vitest';
import {
  formatINR,
  parseINR,
  formatIndianNumberGrouping,
} from '../src/formatters/currency';
import { toWords } from '../src/formatters/toWords';
import { formatDate } from '../src/formatters/date';
import { calculateGST } from '../src/formatters/gstCalc';

describe('Currency Formatter (formatINR)', () => {
  it('should format numbers with Indian comma separators', () => {
    expect(formatINR(1000)).toBe('₹1,000.00');
    expect(formatINR(100000)).toBe('₹1,00,000.00');
    expect(formatINR(12345678)).toBe('₹1,23,45,678.00');
    expect(formatINR(12345678.5, { decimals: 2 })).toBe('₹1,23,45,678.50');
    expect(formatINR(12345678, { decimals: 0 })).toBe('₹1,23,45,678');
    expect(formatINR(12345678, { symbol: false, decimals: 0 })).toBe('1,23,45,678');
  });

  it('should handle negative numbers and zero correctly', () => {
    expect(formatINR(-50000)).toBe('-₹50,000.00');
    expect(formatINR(0)).toBe('₹0.00');
  });

  it('should format compact Lakhs and Crores', () => {
    expect(formatINR(150000, { compact: 'lakh' })).toBe('₹1.50 Lakh');
    expect(formatINR(15000000, { compact: 'crore' })).toBe('₹1.50 Crore');
    expect(formatINR(15000000, { compact: 'crore', shortUnit: true })).toBe('₹1.50 Cr');
    expect(formatINR(250000, { compact: 'auto', shortUnit: true })).toBe('₹2.50 L');
  });

  it('should parse formatted INR strings back to numbers', () => {
    expect(parseINR('₹1,23,45,678.50')).toBe(12345678.5);
    expect(parseINR('1.5 Cr')).toBe(15000000);
    expect(parseINR('25 Lakh')).toBe(2500000);
  });

  it('should format indian number grouping directly', () => {
    expect(formatIndianNumberGrouping('100')).toBe('100');
    expect(formatIndianNumberGrouping('100000')).toBe('1,00,000');
    expect(formatIndianNumberGrouping('10000000')).toBe('1,00,00,000');
  });
});

describe('Number to Words (toWords)', () => {
  it('should convert numbers to English words (Lakhs/Crores)', () => {
    expect(toWords(0)).toBe('Zero');
    expect(toWords(1250000)).toBe('Twelve Lakh Fifty Thousand');
    expect(toWords(1250000, { currency: true })).toBe('Rupees Twelve Lakh Fifty Thousand Only');
    expect(toWords(10000000)).toBe('One Crore');
    expect(toWords(105)).toBe('One Hundred Five');
    expect(toWords(100.50, { currency: true })).toBe('Rupees One Hundred and Fifty Paise Only');
  });

  it('should convert numbers to Hindi words', () => {
    expect(toWords(0, { language: 'hi' })).toBe('शून्य');
    expect(toWords(100, { language: 'hi' })).toBe('एक सौ');
    expect(toWords(1250000, { language: 'hi' })).toBe('बारह लाख पचास हज़ार');
    expect(toWords(500, { language: 'hi', currency: true })).toBe('रुपये पाँच सौ मात्र');
  });

  it('should convert numbers to Tamil words', () => {
    expect(toWords(0, { language: 'ta' })).toBe('பூஜ்ஜியம்');
    expect(toWords(100, { language: 'ta' })).toBe('நூறு');
    expect(toWords(1000, { language: 'ta' })).toBe('ஆயிரம்');
    expect(toWords(1250000, { language: 'ta' })).toBe('பன்னிரண்டு லட்சம் ஐம்பது ஆயிரம்');
    expect(toWords(500, { language: 'ta', currency: true })).toBe('ரூபாய் ஐந்நூறு மட்டும்');
  });

  it('should convert numbers to Malayalam words', () => {
    expect(toWords(0, { language: 'ml' })).toBe('പൂജ്യം');
    expect(toWords(100, { language: 'ml' })).toBe('നൂറ്');
    expect(toWords(1000, { language: 'ml' })).toBe('ആയിരം');
    expect(toWords(1250000, { language: 'ml' })).toBe('പന്ത്രണ്ട് ലക്ഷം അമ്പത് ആയിരം');
    expect(toWords(500, { language: 'ml', currency: true })).toBe('രൂപ അഞ്ഞൂറ് മാത്രം');
  });

  it('should convert numbers to Telugu words', () => {
    expect(toWords(0, { language: 'te' })).toBe('సున్నా');
    expect(toWords(100, { language: 'te' })).toBe('వంద');
    expect(toWords(1000, { language: 'te' })).toBe('వెయ్యి');
    expect(toWords(1250000, { language: 'te' })).toBe('పన్నెండు లక్షలు యాభై వేలు');
    expect(toWords(500, { language: 'te', currency: true })).toBe('రూపాయలు ఐదు వందలు మాత్రమే');
  });

  it('should convert numbers to Kannada words', () => {
    expect(toWords(0, { language: 'kn' })).toBe('ಸೊನ್ನೆ');
    expect(toWords(100, { language: 'kn' })).toBe('ನೂರು');
    expect(toWords(1000, { language: 'kn' })).toBe('ಒಂದು ಸಾವಿರ');
    expect(toWords(1250000, { language: 'kn' })).toBe('ಹನ್ನೆರಡು ಲಕ್ಷ ಐವತ್ತು ಸಾವಿರ');
    expect(toWords(500, { language: 'kn', currency: true })).toBe('ರೂಪಾಯಿ ಐನೂರು ಮಾತ್ರ');
  });
});

describe('Date Formatter (formatDate)', () => {
  const sampleDate = new Date('2026-08-15T10:00:00Z');

  it('should format standard Indian dates', () => {
    expect(formatDate(sampleDate)).toBe('15-08-2026');
    expect(formatDate(sampleDate, { pattern: 'DD/MM/YYYY' })).toBe('15/08/2026');
    expect(formatDate(sampleDate, { pattern: 'DD MMM YYYY' })).toBe('15 Aug 2026');
    expect(formatDate(sampleDate, { pattern: 'DD MMMM YYYY' })).toBe('15 August 2026');
  });

  it('should format regional month names', () => {
    expect(formatDate(sampleDate, { pattern: 'DD MMMM YYYY', language: 'ta' })).toBe('15 ஆகஸ்ட் 2026');
    expect(formatDate(sampleDate, { pattern: 'DD MMMM YYYY', language: 'hi' })).toBe('15 अगस्त 2026');
  });
});

describe('GST Calculator (calculateGST)', () => {
  it('should calculate exclusive GST with CGST/SGST split', () => {
    const res = calculateGST(1000, 18, { mode: 'exclusive' });
    expect(res.baseAmount).toBe(1000);
    expect(res.gstAmount).toBe(180);
    expect(res.totalAmount).toBe(1180);
    expect(res.cgst).toBe(90);
    expect(res.sgst).toBe(90);
    expect(res.igst).toBe(0);
  });

  it('should calculate inclusive GST', () => {
    const res = calculateGST(1180, 18, { mode: 'inclusive' });
    expect(res.totalAmount).toBe(1180);
    expect(res.baseAmount).toBe(1000);
    expect(res.gstAmount).toBe(180);
    expect(res.cgst).toBe(90);
    expect(res.sgst).toBe(90);
  });

  it('should calculate inter-state IGST', () => {
    const res = calculateGST(1000, 18, { isInterState: true });
    expect(res.igst).toBe(180);
    expect(res.cgst).toBe(0);
    expect(res.sgst).toBe(0);
  });
});
