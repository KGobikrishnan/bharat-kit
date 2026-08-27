import { VoterIDValidationResult } from '../types';

/**
 * Validates an Indian Voter ID (EPIC - Electors Photo Identity Card)
 * Format: 3 alphabetical characters followed by 7 numeric digits (e.g. ABC1234567)
 */
export function validateVoterID(voterId: string): VoterIDValidationResult {
  if (!voterId || typeof voterId !== 'string') {
    return { isValid: false, error: 'Voter ID is required and must be a string' };
  }

  const normalized = voterId.trim().toUpperCase();

  if (normalized.length !== 10) {
    return {
      isValid: false,
      error: `Voter ID must be exactly 10 characters (received ${normalized.length})`,
    };
  }

  const epicRegex = /^[A-Z]{3}[0-9]{7}$/;
  if (!epicRegex.test(normalized)) {
    return {
      isValid: false,
      error: 'Invalid Voter ID format. Expected 3 uppercase letters followed by 7 digits (e.g. ABC1234567)',
    };
  }

  return {
    isValid: true,
    voterId: normalized,
  };
}
