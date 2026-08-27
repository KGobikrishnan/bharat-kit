import { useState, useCallback, useMemo } from 'react';
import { formatINR } from '../formatters/currency';
import { toWords } from '../formatters/toWords';
import { FormatINROptions, SupportedLanguage } from '../types';

export interface UseINROptions extends FormatINROptions {
  language?: SupportedLanguage;
  words?: boolean;
}

export function useINR(initialAmount: number | string = '', options: UseINROptions = {}) {
  const [rawAmount, setRawAmount] = useState<string>(String(initialAmount || ''));

  const numericValue = useMemo(() => {
    if (!rawAmount) return 0;
    const clean = String(rawAmount).replace(/[^0-9.-]+/g, '');
    const val = parseFloat(clean);
    return isNaN(val) ? 0 : val;
  }, [rawAmount]);

  const formatted = useMemo(() => {
    if (!rawAmount) return '';
    return formatINR(numericValue, options);
  }, [numericValue, rawAmount, options]);

  const words = useMemo(() => {
    if (!rawAmount || !options.words) return '';
    return toWords(numericValue, {
      language: options.language || 'en',
      currency: true,
    });
  }, [numericValue, rawAmount, options]);

  const setValue = useCallback((value: number | string) => {
    setRawAmount(String(value));
  }, []);

  return {
    raw: rawAmount,
    value: numericValue,
    formatted,
    words,
    setValue,
  };
}
