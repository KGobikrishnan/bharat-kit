# bharat-kit 🇮🇳

> The missing React & TypeScript utility library for Indian developers — validators, formatters, hooks, and masked input components built specifically for India's real-world data formats.

[![npm version](https://img.shields.io/npm/v/bharat-kit.svg?style=flat-square&color=FF9933)](https://www.npmjs.com/package/bharat-kit)
[![license](https://img.shields.io/npm/l/bharat-kit.svg?style=flat-square&color=138808)](https://github.com/KGobikrishnan/bharat-kit/blob/main/LICENSE)
[![bundle size](https://img.shields.io/bundlephobia/minzip/bharat-kit?style=flat-square&color=000080)](https://bundlephobia.com/package/bharat-kit)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=flat-square)](https://www.typescriptlang.org/)

---

## 🎯 Why `bharat-kit`?

| Without `bharat-kit` ❌ | With `bharat-kit` ✅ |
|---|---|
| Write Aadhaar validator from scratch with buggy regex | Verhoeff algorithm checksum validation with masking (`XXXX-XXXX-1234`) |
| Google "India phone regex" and copy-paste garbage | Handles +91, 0, 10-digit mobile + telecom circle detection |
| ₹ formatting breaks across various browser locales | Guaranteed Indian numbering (`₹1,23,45,678`) + Lakh/Crore compact tags |
| Complex number-to-words logic in apps | Multi-language Number to Words: **English**, **Hindi**, and **Tamil** |
| Scattered form validation boilerplate | Single `useIndianForm()` hook managing all Indian field states |
| No types & runtime bugs in production | 100% strict TypeScript types & tree-shakeable dual ESM/CJS build |

---

## 📦 Installation

```bash
npm install bharat-kit
# or
yarn add bharat-kit
# or
pnpm add bharat-kit
# or
bun add bharat-kit
```

---

## ⚡ Quick Start

```typescript
import {
  validateAadhaar,
  validatePAN,
  validateGST,
  validateIFSC,
  validatePhone,
  validatePincode,
  formatINR,
  toWords,
  formatDate,
  calculateGST,
  useIndianForm,
  useINR,
  AadhaarInput,
  INRInput,
} from 'bharat-kit';
```

---

## 🛠️ Feature Overview & API Reference

### 1. Validators

#### `validateAadhaar(aadhaarNumber)`
Validates an Indian 12-digit Aadhaar number using the authentic **Verhoeff algorithm** checksum (not just simple regex).
```typescript
import { validateAadhaar } from 'bharat-kit';

const res = validateAadhaar('367598324511');
// {
//   isValid: true,
//   formatted: '3675 9832 4511',
//   masked: 'XXXX XXXX 4511'
// }
```

#### `validatePAN(panNumber)`
Validates 10-character PAN card format and **decodes the entity holder type** based on the 4th character (`P` = Individual, `C` = Company, `H` = HUF, `F` = Firm, `T` = Trust, etc.).
```typescript
import { validatePAN } from 'bharat-kit';

const res = validatePAN('ABCPE1234F');
// {
//   isValid: true,
//   pan: 'ABCPE1234F',
//   entityType: 'Individual',
//   isIndividual: true
// }
```

#### `validateGST(gstin)`
Validates a 15-character GSTIN, validates the state code, validates the embedded PAN, and runs a **Mod 36 checksum calculation**.
```typescript
import { validateGST, getGSTState } from 'bharat-kit';

const res = validateGST('27AAPFU0939F1ZV');
// {
//   isValid: true,
//   gstin: '27AAPFU0939F1ZV',
//   stateCode: '27',
//   stateName: 'Maharashtra',
//   pan: 'AAPFU0939F',
//   entityNumber: '1',
//   checksum: 'V'
// }
```

#### `validateIFSC(code)`
Validates an 11-character Indian Financial System Code and extracts the bank name and branch code.
```typescript
import { validateIFSC } from 'bharat-kit';

const res = validateIFSC('SBIN0001234');
// {
//   isValid: true,
//   code: 'SBIN0001234',
//   bankCode: 'SBIN',
//   bankName: 'State Bank of India',
//   branchCode: '001234'
// }
```

#### `validatePhone(phone)`
Validates 10-digit Indian mobile numbers (+91, 0, 91 prefixes handled) and identifies telecom operators / circles.
```typescript
import { validatePhone, formatPhone } from 'bharat-kit';

const res = validatePhone('+91 98765 43210');
// {
//   isValid: true,
//   phone: '9876543210',
//   formatted: '+91 98765 43210',
//   operator: 'Airtel / Vodafone-Idea'
// }
```

#### `validatePincode(pincode)`
Validates 6-digit Indian PIN codes and extracts the **Postal Zone & State/UT**.
```typescript
import { validatePincode } from 'bharat-kit';

const res = validatePincode('600001');
// {
//   isValid: true,
//   pincode: '600001',
//   zone: 'Southern',
//   stateName: 'Tamil Nadu / Puducherry'
// }
```

#### `validateVoterID(voterId)`
Validates Indian Voter ID (EPIC card format — 3 letters + 7 digits).

---

### 2. Formatters

#### `formatINR(amount, options?)`
Formats any number into Indian Rupee notation (`₹1,23,45,678.00`) with support for Lakh/Crore compact tags.
```typescript
import { formatINR } from 'bharat-kit';

formatINR(12345678); 
// "₹1,23,45,678.00"

formatINR(1250000, { compact: 'auto' }); 
// "₹12.50 Lakh"

formatINR(15000000, { compact: 'crore', shortUnit: true }); 
// "₹1.50 Cr"

formatINR(50000, { symbol: false, decimals: 0 }); 
// "50,000"
```

#### `toWords(amount, options?)`
Converts numbers to words following the Indian numbering system (Units, Thousands, Lakhs, Crores) in **6 Indian Languages**:
- **English** (`en`)
- **Tamil** (`ta` - தமிழ்)
- **Malayalam** (`ml` - മലയാളം)
- **Telugu** (`te` - తెలుగు)
- **Kannada** (`kn` - ಕನ್ನಡ)
- **Hindi** (`hi` - हिंदी)

```typescript
import { toWords } from 'bharat-kit';

// English
toWords(1250000, { currency: true });
// "Rupees Twelve Lakh Fifty Thousand Only"

// Tamil (தமிழ்)
toWords(1250000, { language: 'ta', currency: true });
// "ரூபாய் பன்னிரண்டு லட்சம் ஐம்பது ஆயிரம் மட்டும்"

// Malayalam (മലയാളം)
toWords(1250000, { language: 'ml', currency: true });
// "രൂപ പന്ത്രണ്ട് ലക്ഷം അമ്പത് ആയിരം മാത്രം"

// Telugu (తెలుగు)
toWords(1250000, { language: 'te', currency: true });
// "రూపాయలు పన్నెండు లక్షలు యాభై వేలు మాత్రమే"

// Kannada (ಕನ್ನಡ)
toWords(1250000, { language: 'kn', currency: true });
// "ರೂಪಾಯಿ ಹನ್ನೆರಡು ಲಕ್ಷ ಐವತ್ತು ಸಾವಿರ ಮಾತ್ರ"

// Hindi (हिंदी)
toWords(1250000, { language: 'hi', currency: true });
// "रुपये बारह लाख पचास हज़ार मात्र"
```

#### `formatDate(date, options?)`
Formats dates to standard Indian format (`DD-MM-YYYY`, `DD/MM/YYYY`, `DD MMMM YYYY`) with regional month names.
```typescript
import { formatDate } from 'bharat-kit';

formatDate(new Date(), { pattern: 'DD-MM-YYYY' });
// "28-08-2026"

formatDate(new Date(), { pattern: 'DD MMMM YYYY', language: 'ta' });
// "28 ஆகஸ்ட் 2026"
```

#### `calculateGST(amount, rate, options?)`
Calculates GST split (CGST + SGST or IGST) with inclusive and exclusive modes.
```typescript
import { calculateGST } from 'bharat-kit';

calculateGST(1000, 18, { mode: 'exclusive' });
// {
//   baseAmount: 1000,
//   rate: 18,
//   gstAmount: 180,
//   totalAmount: 1180,
//   cgst: 90,
//   sgst: 90,
//   igst: 0,
//   mode: 'exclusive'
// }
```

---

### 3. React Hooks

#### `useIndianForm(schema, initialValues?)`
Complete form management and auto-validation hook for Indian fields.
```tsx
import React from 'react';
import { useIndianForm } from 'bharat-kit';

export function KYCForm() {
  const { values, errors, touched, isValid, handleChange, handleBlur, validateAll } = useIndianForm({
    pan: { type: 'pan', required: true },
    aadhaar: { type: 'aadhaar', required: true },
    phone: { type: 'phone', required: true },
    gst: { type: 'gst', required: false },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateAll()) {
      console.log('Form is valid! Submitting:', values);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <div>
        <label>PAN Card Number</label>
        <input
          value={values.pan}
          onChange={(e) => handleChange('pan', e.target.value)}
          onBlur={() => handleBlur('pan')}
        />
        {touched.pan && errors.pan && <span className="error">{errors.pan}</span>}
      </div>

      <button type="submit" disabled={!isValid}>Submit KYC</button>
    </form>
  );
}
```

#### `useINR(amount, options?)`
Real-time live INR currency calculation with words and formatted display.
```tsx
import React from 'react';
import { useINR } from 'bharat-kit';

export function SalaryCalculator() {
  const { raw, value, formatted, words, setValue } = useINR(50000, { words: true });

  return (
    <div>
      <input
        type="number"
        value={raw}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Formatted: {formatted}</p>
      <p>In Words: {words}</p>
    </div>
  );
}
```

---

### 4. React Components

#### `<AadhaarInput />`
Masked / auto-spaced Aadhaar input component that auto-formats `XXXX XXXX XXXX` as user types.
```tsx
import { AadhaarInput } from 'bharat-kit';

<AadhaarInput
  placeholder="Enter Aadhaar Number"
  showStatusIcon={true}
  onChange={(rawDigits, result) => {
    console.log('Aadhaar digits:', rawDigits);
    console.log('Is valid:', result.isValid);
  }}
/>
```

#### `<INRInput />`
Currency input component with `₹` adornment and live Indian lakh comma formatting.
```tsx
import { INRInput } from 'bharat-kit';

<INRInput
  placeholder="0.00"
  showSymbol={true}
  onChange={(numericVal, formattedStr) => {
    console.log('Numeric:', numericVal, 'Formatted:', formattedStr);
  }}
/>
```

---

## 🌳 Tree-Shakeable by Design

`bharat-kit` is built with tree-shaking from day one. You only bundle what you import:

```typescript
// Only `formatINR` is included in your production bundle!
import { formatINR } from 'bharat-kit';
```

---

## 🧪 Testing

`bharat-kit` is tested using **Vitest** against authentic Indian datasets, Verhoeff checksum permutations, and edge cases.

```bash
npm test
```

---

## 👨‍💻 Author & Maintainer

**Gobi Krishnan K**
- GitHub: [@KGobikrishnan](https://github.com/KGobikrishnan)

---

## 📄 License

MIT © [Gobi Krishnan K](https://github.com/KGobikrishnan/bharat-kit)
