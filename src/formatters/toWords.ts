import { ToWordsOptions, SupportedLanguage } from '../types';

// ==========================================
// English Number-to-Words Data & Logic
// ==========================================
const EN_ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen',
];

const EN_TENS = [
  '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety',
];

function convertLessThanThousandEN(n: number): string {
  if (n === 0) return '';
  if (n < 20) return EN_ONES[n];
  if (n < 100) {
    const tens = EN_TENS[Math.floor(n / 10)];
    const ones = EN_ONES[n % 10];
    return ones ? `${tens} ${ones}` : tens;
  }
  const hundreds = EN_ONES[Math.floor(n / 100)];
  const remainder = n % 100;
  const remStr = remainder > 0 ? ` ${convertLessThanThousandEN(remainder)}` : '';
  return `${hundreds} Hundred${remStr}`;
}

function toWordsEnglish(num: number): string {
  if (num === 0) return 'Zero';

  const crore = Math.floor(num / 10000000);
  const remainderAfterCrore = num % 10000000;

  const lakh = Math.floor(remainderAfterCrore / 100000);
  const remainderAfterLakh = remainderAfterCrore % 100000;

  const thousand = Math.floor(remainderAfterLakh / 1000);
  const remainderAfterThousand = remainderAfterLakh % 1000;

  const parts: string[] = [];

  if (crore > 0) {
    parts.push(`${toWordsEnglish(crore)} Crore`);
  }
  if (lakh > 0) {
    parts.push(`${convertLessThanThousandEN(lakh)} Lakh`);
  }
  if (thousand > 0) {
    parts.push(`${convertLessThanThousandEN(thousand)} Thousand`);
  }
  if (remainderAfterThousand > 0) {
    parts.push(convertLessThanThousandEN(remainderAfterThousand));
  }

  return parts.join(' ').trim();
}

// ==========================================
// Hindi Number-to-Words Data & Logic
// ==========================================
const HI_NUMS: Record<number, string> = {
  0: 'शून्य', 1: 'एक', 2: 'दो', 3: 'तीन', 4: 'चार', 5: 'पाँच', 6: 'छह', 7: 'सात', 8: 'आठ', 9: 'नौ',
  10: 'दस', 11: 'ग्यारह', 12: 'बारह', 13: 'तेरह', 14: 'चौदह', 15: 'पंद्रह', 16: 'सोलह', 17: 'सत्रह', 18: 'अट्ठारह', 19: 'उन्नीस',
  20: 'बीस', 21: 'इक्कीस', 22: 'बाईस', 23: 'तेईस', 24: 'चौबीस', 25: 'पच्चीस', 26: 'छब्बीस', 27: 'सत्ताईस', 28: 'अट्ठाईस', 29: 'उनतीस',
  30: 'तीस', 31: 'इकत्तीस', 32: 'बत्तीस', 33: 'तैंतीस', 34: 'चौंतीस', 35: 'पैंतीस', 36: 'छत्तीस', 37: 'सैंतीस', 38: 'अड़तीस', 39: 'उनतालीस',
  40: 'चालीस', 41: 'इकतालीस', 42: 'बयालीस', 43: 'तैंतालीस', 44: 'चवालीस', 45: 'पैंतालीस', 46: 'छियालीस', 47: 'सैंतालीस', 48: 'अड़तालीस', 49: 'उनचास',
  50: 'पचास', 51: 'इक्यावन', 52: 'बावन', 53: 'तिरेपन', 54: 'चौवन', 55: 'पचपन', 56: 'छप्पन', 57: 'सत्तावन', 58: 'अट्ठावन', 59: 'उनसठ',
  60: 'साठ', 61: 'इकसठ', 62: 'बासठ', 63: 'तिरेसठ', 64: 'चौंसठ', 65: 'पैंसठ', 66: 'छियासठ', 67: 'सरसठ', 68: 'अड़सठ', 69: 'उनहत्तर',
  70: 'सत्तर', 71: 'इकहत्तर', 72: 'बहत्तर', 73: 'तिहत्तर', 74: 'चौहत्तर', 75: 'पचहत्तर', 76: 'छिहत्तर', 77: 'सतहत्तर', 78: 'अठहत्तर', 79: 'उनासी',
  80: 'अस्सी', 81: 'इक्यासी', 82: 'बयासी', 83: 'तिरासी', 84: 'चौरासी', 85: 'पचासी', 86: 'छियासी', 87: 'सत्तासी', 88: 'अट्ठासी', 89: 'नवासी',
  90: 'नब्बे', 91: 'इक्यानवे', 92: 'बानवे', 93: 'तिरानवे', 94: 'चौरानवे', 95: 'पंचानवे', 96: 'छियानवे', 97: 'सत्तानवे', 98: 'अट्ठानवे', 99: 'निन्यानवे',
};

function convertLessThanThousandHI(n: number): string {
  if (n === 0) return '';
  if (n < 100) return HI_NUMS[n];
  const hundreds = Math.floor(n / 100);
  const remainder = n % 100;
  const remStr = remainder > 0 ? ` ${HI_NUMS[remainder]}` : '';
  return `${HI_NUMS[hundreds]} सौ${remStr}`;
}

function toWordsHindi(num: number): string {
  if (num === 0) return 'शून्य';

  const crore = Math.floor(num / 10000000);
  const remainderAfterCrore = num % 10000000;

  const lakh = Math.floor(remainderAfterCrore / 100000);
  const remainderAfterLakh = remainderAfterCrore % 100000;

  const thousand = Math.floor(remainderAfterLakh / 1000);
  const remainderAfterThousand = remainderAfterLakh % 1000;

  const parts: string[] = [];

  if (crore > 0) {
    parts.push(`${toWordsHindi(crore)} करोड़`);
  }
  if (lakh > 0) {
    parts.push(`${convertLessThanThousandHI(lakh)} लाख`);
  }
  if (thousand > 0) {
    parts.push(`${convertLessThanThousandHI(thousand)} हज़ार`);
  }
  if (remainderAfterThousand > 0) {
    parts.push(convertLessThanThousandHI(remainderAfterThousand));
  }

  return parts.join(' ').trim();
}

// ==========================================
// Tamil Number-to-Words Data & Logic
// ==========================================
const TA_ONES: Record<number, string> = {
  0: 'பூஜ்ஜியம்', 1: 'ஒன்று', 2: 'இரண்டு', 3: 'மூன்று', 4: 'நான்கு', 5: 'ஐந்து', 6: 'ஆறு', 7: 'ஏழு', 8: 'எட்டு', 9: 'ஒன்பது',
  10: 'பத்து', 11: 'பதினொன்று', 12: 'பன்னிரண்டு', 13: 'பதின்மூன்று', 14: 'பதினான்கு', 15: 'பதினைந்து', 16: 'பதினாறு', 17: 'பதினேழு', 18: 'பதினெட்டு', 19: 'பத்தொன்பது',
};

const TA_TENS_PREFIX: Record<number, string> = {
  2: 'இருபத்தி', 3: 'முப்பத்தி', 4: 'நாற்பத்தி', 5: 'ஐம்பத்தி', 6: 'அறுபத்தி', 7: 'எழுபத்தி', 8: 'எண்பத்தி', 9: 'தொண்ணூற்றி',
};

const TA_TENS_EXACT: Record<number, string> = {
  20: 'இருபது', 30: 'முப்பது', 40: 'நாற்பது', 50: 'ஐம்பது', 60: 'அறுபது', 70: 'எழுபது', 80: 'எண்பது', 90: 'தொண்ணூறு',
};

const TA_HUNDREDS: Record<number, string> = {
  1: 'நூறு', 2: 'இருநூறு', 3: 'முந்நூறு', 4: 'நானூறு', 5: 'ஐந்நூறு', 6: 'அறுநூறு', 7: 'எழுநூறு', 8: 'எண்ணூறு', 9: 'தொள்ளாயிரம்',
};

const TA_HUNDREDS_PREFIX: Record<number, string> = {
  1: 'நூற்றி', 2: 'இருநூற்றி', 3: 'முந்நூற்றி', 4: 'நானூற்றி', 5: 'ஐந்நூற்றி', 6: 'அறுநூற்றி', 7: 'எழுநூற்றி', 8: 'எண்ணூற்றி', 9: 'தொள்ளாயிரத்து',
};

function convertLessThanHundredTA(n: number): string {
  if (n === 0) return '';
  if (n < 20) return TA_ONES[n];
  if (n % 10 === 0) return TA_TENS_EXACT[n];
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return `${TA_TENS_PREFIX[tens]} ${TA_ONES[ones]}`;
}

function convertLessThanThousandTA(n: number): string {
  if (n === 0) return '';
  if (n < 100) return convertLessThanHundredTA(n);
  const hundreds = Math.floor(n / 100);
  const remainder = n % 100;
  if (remainder === 0) return TA_HUNDREDS[hundreds];
  return `${TA_HUNDREDS_PREFIX[hundreds]} ${convertLessThanHundredTA(remainder)}`;
}

function toWordsTamil(num: number): string {
  if (num === 0) return 'பூஜ்ஜியம்';

  const crore = Math.floor(num / 10000000);
  const remainderAfterCrore = num % 10000000;

  const lakh = Math.floor(remainderAfterCrore / 100000);
  const remainderAfterLakh = remainderAfterCrore % 100000;

  const thousand = Math.floor(remainderAfterLakh / 1000);
  const remainderAfterThousand = remainderAfterLakh % 1000;

  const parts: string[] = [];

  if (crore > 0) {
    parts.push(`${toWordsTamil(crore)} கோடி`);
  }
  if (lakh > 0) {
    if (lakh === 1) {
      parts.push('ஒரு லட்சம்');
    } else {
      parts.push(`${convertLessThanThousandTA(lakh)} லட்சம்`);
    }
  }
  if (thousand > 0) {
    if (thousand === 1) {
      parts.push('ஆயிரம்');
    } else {
      parts.push(`${convertLessThanThousandTA(thousand)} ஆயிரம்`);
    }
  }
  if (remainderAfterThousand > 0) {
    parts.push(convertLessThanThousandTA(remainderAfterThousand));
  }

  return parts.join(' ').trim();
}

/**
 * Converts a number to words according to Indian numbering system (Lakhs / Crores).
 * Supports English, Hindi, and Tamil languages.
 *
 * @param amount Number or string amount
 * @param options Language ('en' | 'hi' | 'ta') and currency suffix configuration
 */
export function toWords(
  amount: number | string,
  options: ToWordsOptions = {}
): string {
  if (amount === null || amount === undefined || amount === '') {
    return '';
  }

  const num = typeof amount === 'string' ? parseFloat(amount.replace(/,/g, '')) : amount;
  if (isNaN(num)) return '';

  const { language = 'en', currency = false } = options;
  const isNegative = num < 0;
  const absNum = Math.abs(num);

  // Integer and decimal separation (Paise handling)
  const integerPart = Math.floor(absNum);
  const decimalPart = Math.round((absNum - integerPart) * 100);

  let words = '';

  switch (language as SupportedLanguage) {
    case 'hi': {
      words = toWordsHindi(integerPart);
      if (currency) {
        words = `रुपये ${words}`;
        if (decimalPart > 0) {
          words += ` और ${toWordsHindi(decimalPart)} पैसे`;
        }
        words += ' मात्र';
      } else if (decimalPart > 0) {
        words += ` दशमलव ${toWordsHindi(decimalPart)}`;
      }
      break;
    }

    case 'ta': {
      words = toWordsTamil(integerPart);
      if (currency) {
        words = `ரூபாய் ${words}`;
        if (decimalPart > 0) {
          words += ` மற்றும் ${toWordsTamil(decimalPart)} காசுகள்`;
        }
        words += ' மட்டும்';
      } else if (decimalPart > 0) {
        words += ` புள்ளி ${toWordsTamil(decimalPart)}`;
      }
      break;
    }

    case 'en':
    default: {
      words = toWordsEnglish(integerPart);
      if (currency) {
        words = `Rupees ${words}`;
        if (decimalPart > 0) {
          words += ` and ${toWordsEnglish(decimalPart)} Paise`;
        }
        words += ' Only';
      } else if (decimalPart > 0) {
        words += ` point ${toWordsEnglish(decimalPart)}`;
      }
      break;
    }
  }

  return isNegative ? `Minus ${words}` : words;
}
