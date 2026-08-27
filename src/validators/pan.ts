import { PANValidationResult, PANEntityType } from '../types';

/**
 * 4th character mapping to PAN entity holder type
 */
export const PAN_ENTITY_MAP: Record<string, PANEntityType> = {
  P: 'Individual',
  C: 'Company',
  H: 'HUF',
  F: 'Firm',
  A: 'Association of Persons (AOP)',
  T: 'Trust',
  B: 'Body of Individuals (BOI)',
  L: 'Local Authority',
  J: 'Artificial Juridical Person',
  G: 'Government',
};

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

/**
 * Validates an Indian Permanent Account Number (PAN)
 * Pattern: [A-Z]{3}[PCHFATBLJG][A-Z][0-9]{4}[A-Z]
 *
 * @param pan 10-character PAN string
 * @returns PANValidationResult with entity type decode
 */
export function validatePAN(pan: string): PANValidationResult {
  if (!pan || typeof pan !== 'string') {
    return { isValid: false, error: 'PAN is required and must be a string' };
  }

  const normalized = pan.trim().toUpperCase();

  if (normalized.length !== 10) {
    return {
      isValid: false,
      error: `PAN must be exactly 10 characters (received ${normalized.length})`,
    };
  }

  if (!PAN_REGEX.test(normalized)) {
    return {
      isValid: false,
      error: 'Invalid PAN format. Expected format: 5 letters, 4 numbers, 1 letter (e.g. ABCDE1234F)',
    };
  }

  const fourthChar = normalized[3];
  const entityType = PAN_ENTITY_MAP[fourthChar];

  if (!entityType) {
    return {
      isValid: false,
      error: `Invalid 4th character '${fourthChar}' in PAN. Must represent a valid Indian taxpayer entity (e.g. P, C, H, F, A, T, B, L, J, G)`,
    };
  }

  return {
    isValid: true,
    pan: normalized,
    entityType,
    isIndividual: entityType === 'Individual',
  };
}
