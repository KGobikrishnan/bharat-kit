import { FormatDateOptions } from '../types';

const EN_MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const EN_MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const HI_MONTHS_FULL = [
  'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
];

const TA_MONTHS_FULL = [
  'ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்',
  'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்',
];

/**
 * Formats a Date object or ISO string to standard Indian Date formats (DD-MM-YYYY, DD/MM/YYYY, etc.)
 * with support for regional languages.
 */
export function formatDate(
  inputDate: Date | string | number,
  options: FormatDateOptions = {}
): string {
  if (!inputDate) return '';

  const date = typeof inputDate === 'object' ? inputDate : new Date(inputDate);
  if (isNaN(date.getTime())) return '';

  const { pattern = 'DD-MM-YYYY', language = 'en' } = options;

  const day = String(date.getDate()).padStart(2, '0');
  const monthIndex = date.getMonth();
  const monthNum = String(monthIndex + 1).padStart(2, '0');
  const year = String(date.getFullYear());

  let monthText = EN_MONTHS_SHORT[monthIndex];
  if (pattern === 'DD MMMM YYYY') {
    if (language === 'hi') {
      monthText = HI_MONTHS_FULL[monthIndex];
    } else if (language === 'ta') {
      monthText = TA_MONTHS_FULL[monthIndex];
    } else {
      monthText = EN_MONTHS_FULL[monthIndex];
    }
  } else if (pattern === 'DD MMM YYYY') {
    monthText = EN_MONTHS_SHORT[monthIndex];
  }

  switch (pattern) {
    case 'DD-MM-YYYY':
      return `${day}-${monthNum}-${year}`;
    case 'DD/MM/YYYY':
      return `${day}/${monthNum}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${monthNum}-${day}`;
    case 'DD MMM YYYY':
      return `${day} ${monthText} ${year}`;
    case 'DD MMMM YYYY':
      return `${day} ${monthText} ${year}`;
    default:
      return `${day}-${monthNum}-${year}`;
  }
}
