/**
 * bharat-kit
 * The comprehensive utility library for Indian developers.
 */

// Types
export * from './types';

// Validators
export {
  validateAadhaar,
  validateVerhoeff,
  formatAadhaar,
  maskAadhaar,
} from './validators/aadhaar';

export {
  validatePAN,
  PAN_ENTITY_MAP,
} from './validators/pan';

export {
  validateGST,
  verifyGSTChecksum,
  getGSTState,
  GST_STATE_CODES,
} from './validators/gst';

export {
  validateIFSC,
  getBankNameFromIFSC,
  MAJOR_BANKS,
} from './validators/ifsc';

export {
  validatePhone,
  normalizePhone,
  formatPhone,
} from './validators/phone';

export {
  validatePincode,
} from './validators/pincode';

export {
  validateVoterID,
} from './validators/voterId';

// Formatters
export {
  formatINR,
  parseINR,
  formatIndianNumberGrouping,
} from './formatters/currency';

export {
  toWords,
} from './formatters/toWords';

export {
  formatDate,
} from './formatters/date';

export {
  calculateGST,
} from './formatters/gstCalc';

// Hooks
export {
  useIndianForm,
} from './hooks/useIndianForm';

export {
  useINR,
} from './hooks/useINR';

// Components
export {
  AadhaarInput,
} from './components/AadhaarInput';

export {
  INRInput,
} from './components/INRInput';
