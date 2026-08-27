import React, { useState, useEffect, useCallback, ChangeEvent } from 'react';
import { validateAadhaar, formatAadhaar } from '../validators/aadhaar';
import { AadhaarValidationResult } from '../types';

export interface AadhaarInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value?: string;
  onChange?: (value: string, result: AadhaarValidationResult) => void;
  masked?: boolean;
  showStatusIcon?: boolean;
  className?: string;
  errorClassName?: string;
}

export const AadhaarInput: React.FC<AadhaarInputProps> = ({
  value = '',
  onChange,
  masked = false,
  showStatusIcon = false,
  className = '',
  errorClassName = '',
  placeholder = 'XXXX XXXX XXXX',
  disabled = false,
  ...rest
}) => {
  const [internalVal, setInternalVal] = useState<string>(value);
  const [validationResult, setValidationResult] = useState<AadhaarValidationResult>(() =>
    validateAadhaar(value)
  );

  useEffect(() => {
    if (value !== internalVal) {
      setInternalVal(value);
      const res = validateAadhaar(value);
      setValidationResult(res);
    }
  }, [value]);

  const handleInputChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const rawInput = e.target.value;
      const digitsOnly = rawInput.replace(/\D/g, '').slice(0, 12);
      const formatted = formatAadhaar(digitsOnly);

      setInternalVal(formatted);
      const res = validateAadhaar(digitsOnly);
      setValidationResult(res);

      if (onChange) {
        onChange(digitsOnly, res);
      }
    },
    [onChange]
  );

  const displayVal = masked && validationResult.isValid && validationResult.masked
    ? validationResult.masked
    : internalVal;

  const isInvalid = internalVal.replace(/\s/g, '').length === 12 && !validationResult.isValid;

  return (
    <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
      <input
        {...rest}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        disabled={disabled}
        placeholder={placeholder}
        value={displayVal}
        onChange={handleInputChange}
        className={`${className} ${isInvalid ? errorClassName : ''}`.trim()}
        style={{
          fontFamily: 'monospace, monospace',
          letterSpacing: '0.08em',
          ...rest.style,
        }}
      />
      {showStatusIcon && internalVal.replace(/\s/g, '').length === 12 && (
        <span
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '14px',
            color: validationResult.isValid ? '#10B981' : '#EF4444',
          }}
        >
          {validationResult.isValid ? '✓' : '✗'}
        </span>
      )}
    </div>
  );
};
