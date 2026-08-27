import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { AadhaarInput } from '../src/components/AadhaarInput';
import { INRInput } from '../src/components/INRInput';

describe('<AadhaarInput />', () => {
  it('should render and format typing with spaces automatically', () => {
    const handleChange = vi.fn();
    render(<AadhaarInput data-testid="aadhaar-input" onChange={handleChange} />);

    const input = screen.getByTestId('aadhaar-input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '367598324511' } });

    expect(input.value).toBe('3675 9832 4511');
    expect(handleChange).toHaveBeenCalledWith(
      '367598324511',
      expect.objectContaining({ isValid: true })
    );
  });
});

describe('<INRInput />', () => {
  it('should render and format rupee inputs dynamically', () => {
    const handleChange = vi.fn();
    render(<INRInput data-testid="inr-input" onChange={handleChange} />);

    const input = screen.getByTestId('inr-input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: '12345678' } });

    expect(input.value).toBe('1,23,45,678');
    expect(handleChange).toHaveBeenCalledWith(12345678, '1,23,45,678');
  });
});
