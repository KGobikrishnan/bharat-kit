import { describe, it, expect } from 'vitest';
import {
  validateAadhaar,
  formatAadhaar,
  maskAadhaar,
  validateVerhoeff,
} from '../src/validators/aadhaar';
import { validatePAN } from '../src/validators/pan';
import { validateGST, getGSTState } from '../src/validators/gst';
import { validateIFSC, getBankNameFromIFSC } from '../src/validators/ifsc';
import { validatePhone, formatPhone } from '../src/validators/phone';
import { validatePincode } from '../src/validators/pincode';
import { validateVoterID } from '../src/validators/voterId';

describe('Aadhaar Validator (Verhoeff)', () => {
  it('should validate valid Aadhaar numbers with Verhoeff checksum', () => {
    // Valid Aadhaar numbers generated via Verhoeff algorithm
    const valid1 = '367598324511';
    const res1 = validateAadhaar(valid1);
    expect(res1.isValid).toBe(true);
    expect(res1.formatted).toBe('3675 9832 4511');
    expect(res1.masked).toBe('XXXX XXXX 4511');

    const valid2 = '234567890124';
    expect(validateVerhoeff(valid2)).toBe(true);
    expect(validateAadhaar(valid2).isValid).toBe(true);
  });

  it('should reject invalid Aadhaar numbers', () => {
    // Starting with 0 or 1
    expect(validateAadhaar('012345678901').isValid).toBe(false);
    expect(validateAadhaar('123456789012').isValid).toBe(false);

    // Invalid length
    expect(validateAadhaar('36759832451').isValid).toBe(false);
    expect(validateAadhaar('3675983245189').isValid).toBe(false);

    // Identical digits
    expect(validateAadhaar('222222222222').isValid).toBe(false);

    // Invalid Verhoeff checksum
    expect(validateAadhaar('367598324519').isValid).toBe(false);
  });

  it('should format and mask Aadhaar correctly', () => {
    expect(formatAadhaar('367598324511')).toBe('3675 9832 4511');
    expect(maskAadhaar('367598324511', '-')).toBe('XXXX-XXXX-4511');
  });
});

describe('PAN Validator', () => {
  it('should validate valid PAN and decode entity holder', () => {
    const individualPAN = validatePAN('ABCPE1234F');
    expect(individualPAN.isValid).toBe(true);
    expect(individualPAN.entityType).toBe('Individual');
    expect(individualPAN.isIndividual).toBe(true);

    const companyPAN = validatePAN('AAACC1234P');
    expect(companyPAN.isValid).toBe(true);
    expect(companyPAN.entityType).toBe('Company');
    expect(companyPAN.isIndividual).toBe(false);

    const trustPAN = validatePAN('XYZTU9999K');
    expect(trustPAN.isValid).toBe(true);
    expect(trustPAN.entityType).toBe('Trust');
  });

  it('should reject invalid PAN formats', () => {
    expect(validatePAN('12345ABCDE').isValid).toBe(false);
    expect(validatePAN('ABCD12345F').isValid).toBe(false);
    expect(validatePAN('ABCDE1234').isValid).toBe(false);
    expect(validatePAN('ABCDE12345').isValid).toBe(false);
  });
});

describe('GST Validator', () => {
  it('should validate valid GST numbers and decode state', () => {
    // 27 (Maharashtra) + AAPFU0939F + 1 + Z + Checksum (V)
    const gstRes = validateGST('27AAPFU0939F1ZV');
    expect(gstRes.isValid).toBe(true);
    expect(gstRes.stateCode).toBe('27');
    expect(gstRes.stateName).toBe('Maharashtra');
    expect(gstRes.pan).toBe('AAPFU0939F');

    expect(getGSTState('33AAPFU0939F1ZV')).toBe('Tamil Nadu');
    expect(getGSTState('07')).toBe('Delhi');
  });

  it('should reject invalid GST numbers', () => {
    // Invalid length
    expect(validateGST('27AAACC1234P1Z').isValid).toBe(false);
    // Invalid state code
    expect(validateGST('98AAACC1234P1ZV').isValid).toBe(false);
    // Invalid 14th char (must be Z)
    expect(validateGST('27AAACC1234P1AV').isValid).toBe(false);
    // Invalid checksum
    expect(validateGST('27AAACC1234P1ZX').isValid).toBe(false);
  });
});

describe('IFSC Validator', () => {
  it('should validate valid IFSC codes and lookup bank', () => {
    const sbi = validateIFSC('SBIN0001234');
    expect(sbi.isValid).toBe(true);
    expect(sbi.bankCode).toBe('SBIN');
    expect(sbi.bankName).toBe('State Bank of India');
    expect(sbi.branchCode).toBe('001234');

    const hdfc = validateIFSC('HDFC0000128');
    expect(hdfc.isValid).toBe(true);
    expect(hdfc.bankName).toBe('HDFC Bank');

    expect(getBankNameFromIFSC('ICIC0000001')).toBe('ICICI Bank');
  });

  it('should reject invalid IFSC codes', () => {
    // 5th character not 0
    expect(validateIFSC('SBIN1001234').isValid).toBe(false);
    // Length not 11
    expect(validateIFSC('SBIN000123').isValid).toBe(false);
    // First 4 not letters
    expect(validateIFSC('12340001234').isValid).toBe(false);
  });
});

describe('Phone Validator', () => {
  it('should validate Indian mobile numbers with prefixes', () => {
    expect(validatePhone('9876543210').isValid).toBe(true);
    expect(validatePhone('+91 98765 43210').isValid).toBe(true);
    expect(validatePhone('09876543210').isValid).toBe(true);
    expect(validatePhone('919876543210').isValid).toBe(true);
    expect(validatePhone('8884441122').operator).toBeDefined();
  });

  it('should reject invalid phone numbers', () => {
    // Starts with 5
    expect(validatePhone('5876543210').isValid).toBe(false);
    // Wrong length
    expect(validatePhone('987654321').isValid).toBe(false);
    // Repeating digits
    expect(validatePhone('9999999999').isValid).toBe(false);
  });

  it('should format phone properly', () => {
    expect(formatPhone('9876543210')).toBe('+91 98765 43210');
    expect(formatPhone('9876543210', { prefix: 'none' })).toBe('98765 43210');
  });
});

describe('Pincode Validator', () => {
  it('should validate 6-digit Pincodes and decode state/zone', () => {
    const delhi = validatePincode('110001');
    expect(delhi.isValid).toBe(true);
    expect(delhi.zone).toBe('Northern');
    expect(delhi.stateName).toBe('Delhi');

    const tn = validatePincode(600001);
    expect(tn.isValid).toBe(true);
    expect(tn.zone).toBe('Southern');
    expect(tn.stateName).toContain('Tamil Nadu');
  });

  it('should reject invalid pincodes', () => {
    // Starts with 0
    expect(validatePincode('012345').isValid).toBe(false);
    // 5 digits
    expect(validatePincode('60000').isValid).toBe(false);
    // 7 digits
    expect(validatePincode('6000011').isValid).toBe(false);
  });
});

describe('Voter ID Validator', () => {
  it('should validate EPIC voter ID', () => {
    expect(validateVoterID('ABC1234567').isValid).toBe(true);
    expect(validateVoterID('xyz9876543').isValid).toBe(true);
    expect(validateVoterID('AB1234567').isValid).toBe(false);
    expect(validateVoterID('ABCD123456').isValid).toBe(false);
  });
});
