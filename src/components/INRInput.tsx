import React, { useState, useEffect, useCallback, ChangeEvent } from 'react';
import { formatIndianNumberGrouping } from '../formatters/currency';

export interface INRInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value?: number | string;
  onChange?: (numericValue: number, formattedString: string) => void;
  showSymbol?: boolean;
  allowDecimals?: boolean;
  className?: string;
}

export const INRInput: React.FC<INRInputProps> = ({
  value = '',
  onChange,
  showSymbol = true,
  allowDecimals = true,
  className = '',
  placeholder = '0.00',
  disabled = false,
  ...rest
}) => {
  const parseRawValue = (val: number | string): string => {
    if (val === '' || val === null || val === undefined) return '';
    const clean = String(val).replace(/[^0-9.]/g, '');
    const parts = clean.split('.');
    const intPart = parts[0] ? formatIndianNumberGrouping(parts[0]) : '';
    if (parts.length > 1 && allowDecimals) {
      return `${intPart}.${parts[1].slice(0, 2)}`;
    }
    return intPart;
  };

  const [displayValue, setDisplayValue] = useState<string>(() => parseRawValue(value));

  useEffect(() => {
    setDisplayValue(parseRawValue(value));
  }, [value]);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      let raw = e.target.value.replace(/[^0-9.]/g, '');

      // Only allow one decimal point
      const parts = raw.split('.');
      if (parts.length > 2) {
        raw = `${parts[0]}.${parts.slice(1).join('')}`;
      }

      const formatted = parseRawValue(raw);
      setDisplayValue(formatted);

      const numericVal = parseFloat(raw);
      if (onChange) {
        onChange(isNaN(numericVal) ? 0 : numericVal, formatted);
      }
    },
    [onChange, allowDecimals]
  );

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        width: '100%',
      }}
    >
      {showSymbol && (
        <span
          style={{
            position: 'absolute',
            left: '12px',
            pointerEvents: 'none',
            color: '#6B7280',
            fontWeight: 600,
          }}
        >
          ₹
        </span>
      )}
      <input
        {...rest}
        type="text"
        inputMode="decimal"
        disabled={disabled}
        placeholder={placeholder}
        value={displayValue}
        onChange={handleChange}
        className={className}
        style={{
          paddingLeft: showSymbol ? '28px' : undefined,
          width: '100%',
          boxSizing: 'border-box',
          ...rest.style,
        }}
      />
    </div>
  );
};
