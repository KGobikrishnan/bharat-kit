import { PincodeValidationResult } from '../types';

/**
 * Postal zones of India (based on first 1-2 digits)
 */
interface PincodeZoneInfo {
  zone: string;
  stateName: string;
}

const PINCODE_PREFIX_MAP: Record<string, PincodeZoneInfo> = {
  // Zone 1 - Northern
  '11': { zone: 'Northern', stateName: 'Delhi' },
  '12': { zone: 'Northern', stateName: 'Haryana' },
  '13': { zone: 'Northern', stateName: 'Haryana' },
  '14': { zone: 'Northern', stateName: 'Punjab' },
  '15': { zone: 'Northern', stateName: 'Punjab' },
  '16': { zone: 'Northern', stateName: 'Chandigarh / Punjab / Haryana' },
  '17': { zone: 'Northern', stateName: 'Himachal Pradesh' },
  '18': { zone: 'Northern', stateName: 'Jammu and Kashmir' },
  '19': { zone: 'Northern', stateName: 'Jammu and Kashmir / Ladakh' },

  // Zone 2 - Northern
  '20': { zone: 'Northern', stateName: 'Uttar Pradesh' },
  '21': { zone: 'Northern', stateName: 'Uttar Pradesh' },
  '22': { zone: 'Northern', stateName: 'Uttar Pradesh' },
  '23': { zone: 'Northern', stateName: 'Uttar Pradesh' },
  '24': { zone: 'Northern', stateName: 'Uttar Pradesh / Uttarakhand' },
  '25': { zone: 'Northern', stateName: 'Uttar Pradesh' },
  '26': { zone: 'Northern', stateName: 'Uttar Pradesh / Uttarakhand' },
  '27': { zone: 'Northern', stateName: 'Uttar Pradesh' },
  '28': { zone: 'Northern', stateName: 'Uttar Pradesh' },

  // Zone 3 - Western
  '30': { zone: 'Western', stateName: 'Rajasthan' },
  '31': { zone: 'Western', stateName: 'Rajasthan' },
  '32': { zone: 'Western', stateName: 'Rajasthan' },
  '33': { zone: 'Western', stateName: 'Rajasthan' },
  '34': { zone: 'Western', stateName: 'Rajasthan' },
  '36': { zone: 'Western', stateName: 'Gujarat' },
  '37': { zone: 'Western', stateName: 'Gujarat' },
  '38': { zone: 'Western', stateName: 'Gujarat' },
  '39': { zone: 'Western', stateName: 'Gujarat / Daman & Diu / Dadra & Nagar Haveli' },

  // Zone 4 - Western
  '40': { zone: 'Western', stateName: 'Maharashtra / Goa' },
  '41': { zone: 'Western', stateName: 'Maharashtra' },
  '42': { zone: 'Western', stateName: 'Maharashtra' },
  '43': { zone: 'Western', stateName: 'Maharashtra' },
  '44': { zone: 'Western', stateName: 'Maharashtra' },
  '45': { zone: 'Western', stateName: 'Madhya Pradesh' },
  '46': { zone: 'Western', stateName: 'Madhya Pradesh' },
  '47': { zone: 'Western', stateName: 'Madhya Pradesh' },
  '48': { zone: 'Western', stateName: 'Madhya Pradesh' },
  '49': { zone: 'Western', stateName: 'Chhattisgarh' },

  // Zone 5 - Southern
  '50': { zone: 'Southern', stateName: 'Telangana / Andhra Pradesh' },
  '51': { zone: 'Southern', stateName: 'Andhra Pradesh' },
  '52': { zone: 'Southern', stateName: 'Andhra Pradesh' },
  '53': { zone: 'Southern', stateName: 'Andhra Pradesh' },
  '56': { zone: 'Southern', stateName: 'Karnataka' },
  '57': { zone: 'Southern', stateName: 'Karnataka' },
  '58': { zone: 'Southern', stateName: 'Karnataka' },
  '59': { zone: 'Southern', stateName: 'Karnataka' },

  // Zone 6 - Southern
  '60': { zone: 'Southern', stateName: 'Tamil Nadu / Puducherry' },
  '61': { zone: 'Southern', stateName: 'Tamil Nadu' },
  '62': { zone: 'Southern', stateName: 'Tamil Nadu' },
  '63': { zone: 'Southern', stateName: 'Tamil Nadu' },
  '64': { zone: 'Southern', stateName: 'Tamil Nadu' },
  '67': { zone: 'Southern', stateName: 'Kerala / Lakshadweep' },
  '68': { zone: 'Southern', stateName: 'Kerala' },
  '69': { zone: 'Southern', stateName: 'Kerala' },

  // Zone 7 - Eastern
  '70': { zone: 'Eastern', stateName: 'West Bengal' },
  '71': { zone: 'Eastern', stateName: 'West Bengal' },
  '72': { zone: 'Eastern', stateName: 'West Bengal' },
  '73': { zone: 'Eastern', stateName: 'West Bengal' },
  '74': { zone: 'Eastern', stateName: 'West Bengal / Andaman & Nicobar' },
  '75': { zone: 'Eastern', stateName: 'Odisha' },
  '76': { zone: 'Eastern', stateName: 'Odisha' },
  '77': { zone: 'Eastern', stateName: 'Odisha' },
  '78': { zone: 'Eastern', stateName: 'Assam' },
  '79': { zone: 'Eastern', stateName: 'North Eastern (Meghalaya/Tripura/Mizoram/Manipur/Nagaland/Arunachal Pradesh)' },

  // Zone 8 - Eastern
  '80': { zone: 'Eastern', stateName: 'Bihar' },
  '81': { zone: 'Eastern', stateName: 'Bihar / Jharkhand' },
  '82': { zone: 'Eastern', stateName: 'Jharkhand' },
  '83': { zone: 'Eastern', stateName: 'Jharkhand' },
  '84': { zone: 'Eastern', stateName: 'Bihar' },
  '85': { zone: 'Eastern', stateName: 'Bihar' },

  // Zone 9 - APS (Army Postal Service)
  '90': { zone: 'Army Postal Service', stateName: '1 Field Post Office (1 FPO)' },
  '91': { zone: 'Army Postal Service', stateName: '2 Field Post Office (2 FPO)' },
};

const ZONE_1ST_DIGIT_MAP: Record<string, string> = {
  '1': 'Northern',
  '2': 'Northern',
  '3': 'Western',
  '4': 'Western',
  '5': 'Southern',
  '6': 'Southern',
  '7': 'Eastern',
  '8': 'Eastern',
  '9': 'Army Postal Service',
};

/**
 * Validates a 6-digit Indian PIN (Postal Index Number) code
 * Format: 6 numeric digits, cannot start with 0
 */
export function validatePincode(pincode: string | number): PincodeValidationResult {
  if (pincode === null || pincode === undefined) {
    return { isValid: false, error: 'Pincode is required' };
  }

  const cleaned = String(pincode).trim().replace(/\s/g, '');

  if (!/^\d+$/.test(cleaned)) {
    return { isValid: false, error: 'Pincode must contain only digits' };
  }

  if (cleaned.length !== 6) {
    return {
      isValid: false,
      error: `Pincode must be exactly 6 digits (received ${cleaned.length})`,
    };
  }

  if (cleaned.startsWith('0')) {
    return {
      isValid: false,
      error: 'Pincode cannot start with 0 in India',
    };
  }

  const prefix2 = cleaned.slice(0, 2);
  const firstDigit = cleaned[0];
  const info = PINCODE_PREFIX_MAP[prefix2];
  const zone = info?.zone || ZONE_1ST_DIGIT_MAP[firstDigit] || 'Unknown';
  const stateName = info?.stateName;

  return {
    isValid: true,
    pincode: cleaned,
    zone,
    stateName,
  };
}
