import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useIndianForm } from '../src/hooks/useIndianForm';
import { useINR } from '../src/hooks/useINR';

describe('useIndianForm Hook', () => {
  it('should initialize and validate fields correctly', () => {
    const { result } = renderHook(() =>
      useIndianForm({
        pan: { type: 'pan', required: true },
        phone: { type: 'phone', required: true },
      })
    );

    expect(result.current.isValid).toBe(false);

    act(() => {
      result.current.handleChange('pan', 'ABCPE1234F');
    });

    expect(result.current.values.pan).toBe('ABCPE1234F');
    expect(result.current.errors.pan).toBeUndefined();

    // Invalid phone
    act(() => {
      result.current.handleChange('phone', '12345');
    });

    expect(result.current.errors.phone).toBeDefined();

    // Fix phone
    act(() => {
      result.current.handleChange('phone', '9876543210');
    });

    expect(result.current.errors.phone).toBeUndefined();
    expect(result.current.isValid).toBe(true);
  });

  it('should validate all fields and mark touched on validateAll()', () => {
    const { result } = renderHook(() =>
      useIndianForm({
        aadhaar: { type: 'aadhaar', required: true },
      })
    );

    let valid = false;
    act(() => {
      valid = result.current.validateAll();
    });

    expect(valid).toBe(false);
    expect(result.current.touched.aadhaar).toBe(true);
    expect(result.current.errors.aadhaar).toBe('aadhaar is required');
  });
});

describe('useINR Hook', () => {
  it('should format values reactively', () => {
    const { result } = renderHook(() => useINR(50000));

    expect(result.current.formatted).toBe('₹50,000.00');
    expect(result.current.value).toBe(50000);

    act(() => {
      result.current.setValue(1250000);
    });

    expect(result.current.formatted).toBe('₹12,50,000.00');
    expect(result.current.value).toBe(1250000);
  });

  it('should produce words if requested', () => {
    const { result } = renderHook(() => useINR(1000, { words: true }));
    expect(result.current.words).toBe('Rupees One Thousand Only');
  });
});
