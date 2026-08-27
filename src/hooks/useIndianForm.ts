import { useState, useCallback } from 'react';
import { validateAadhaar } from '../validators/aadhaar';
import { validatePAN } from '../validators/pan';
import { validateGST } from '../validators/gst';
import { validateIFSC } from '../validators/ifsc';
import { validatePhone } from '../validators/phone';
import { validatePincode } from '../validators/pincode';
import { validateVoterID } from '../validators/voterId';

export type IndianFieldType =
  | 'aadhaar'
  | 'pan'
  | 'gst'
  | 'ifsc'
  | 'phone'
  | 'pincode'
  | 'voterId'
  | 'custom';

export interface FieldConfig {
  type: IndianFieldType;
  required?: boolean;
  customValidator?: (val: string) => { isValid: boolean; error?: string };
}

export type FormSchema = Record<string, FieldConfig>;

export interface FormState<T extends Record<string, any>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  touched: Partial<Record<keyof T, boolean>>;
  isValid: boolean;
}

export function useIndianForm<T extends Record<string, string>>(
  schema: FormSchema,
  initialValues?: Partial<T>
) {
  const initValues = Object.keys(schema).reduce((acc, key) => {
    acc[key as keyof T] = ((initialValues && initialValues[key]) || '') as T[keyof T];
    return acc;
  }, {} as T);

  const [values, setValues] = useState<T>(initValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const validateField = useCallback(
    (name: string, value: string): string | undefined => {
      const config = schema[name];
      if (!config) return undefined;

      if (!value || value.trim() === '') {
        if (config.required) {
          return `${name} is required`;
        }
        return undefined;
      }

      switch (config.type) {
        case 'aadhaar': {
          const res = validateAadhaar(value);
          return res.isValid ? undefined : res.error;
        }
        case 'pan': {
          const res = validatePAN(value);
          return res.isValid ? undefined : res.error;
        }
        case 'gst': {
          const res = validateGST(value);
          return res.isValid ? undefined : res.error;
        }
        case 'ifsc': {
          const res = validateIFSC(value);
          return res.isValid ? undefined : res.error;
        }
        case 'phone': {
          const res = validatePhone(value);
          return res.isValid ? undefined : res.error;
        }
        case 'pincode': {
          const res = validatePincode(value);
          return res.isValid ? undefined : res.error;
        }
        case 'voterId': {
          const res = validateVoterID(value);
          return res.isValid ? undefined : res.error;
        }
        case 'custom': {
          if (config.customValidator) {
            const res = config.customValidator(value);
            return res.isValid ? undefined : res.error;
          }
          return undefined;
        }
        default:
          return undefined;
      }
    },
    [schema]
  );

  const handleChange = useCallback(
    (name: keyof T, value: string) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      const error = validateField(String(name), value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    },
    [validateField]
  );

  const handleBlur = useCallback(
    (name: keyof T) => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      const error = validateField(String(name), values[name] || '');
      setErrors((prev) => ({ ...prev, [name]: error }));
    },
    [validateField, values]
  );

  const validateAll = useCallback((): boolean => {
    let hasError = false;
    const newErrors: Partial<Record<keyof T, string>> = {};
    const newTouched: Partial<Record<keyof T, boolean>> = {};

    Object.keys(schema).forEach((key) => {
      newTouched[key as keyof T] = true;
      const error = validateField(key, values[key as keyof T] || '');
      if (error) {
        newErrors[key as keyof T] = error;
        hasError = true;
      }
    });

    setTouched(newTouched);
    setErrors(newErrors);
    return !hasError;
  }, [schema, validateField, values]);

  const resetForm = useCallback(() => {
    setValues(initValues);
    setErrors({});
    setTouched({});
  }, [initValues]);

  const isFormValid = Object.keys(schema).every((key) => {
    const error = validateField(key, values[key as keyof T] || '');
    return !error;
  });

  return {
    values,
    errors,
    touched,
    isValid: isFormValid,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    setValues,
  };
}
