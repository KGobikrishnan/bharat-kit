import { GSTCalculationResult, GSTCalculationOptions } from '../types';

/**
 * Calculates GST components (CGST, SGST, IGST) for a given amount and rate.
 * Supports inclusive and exclusive calculation modes.
 *
 * @param amount Base or total transaction amount
 * @param rate GST percentage rate (e.g. 5, 12, 18, 28)
 * @param options Mode ('exclusive' | 'inclusive') and isInterState flag
 */
export function calculateGST(
  amount: number,
  rate: number,
  options: GSTCalculationOptions = {}
): GSTCalculationResult {
  const { mode = 'exclusive', isInterState = false } = options;

  let baseAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === 'inclusive') {
    // Total includes GST
    totalAmount = Number(amount.toFixed(2));
    baseAmount = Number(((amount * 100) / (100 + rate)).toFixed(2));
    gstAmount = Number((totalAmount - baseAmount).toFixed(2));
  } else {
    // Total is base + GST
    baseAmount = Number(amount.toFixed(2));
    gstAmount = Number(((baseAmount * rate) / 100).toFixed(2));
    totalAmount = Number((baseAmount + gstAmount).toFixed(2));
  }

  let cgst = 0;
  let sgst = 0;
  let igst = 0;

  if (isInterState) {
    igst = gstAmount;
  } else {
    // Equal 50-50 split between CGST and SGST
    cgst = Number((gstAmount / 2).toFixed(2));
    sgst = Number((gstAmount - cgst).toFixed(2));
  }

  return {
    baseAmount,
    rate,
    gstAmount,
    totalAmount,
    cgst,
    sgst,
    igst,
    mode,
  };
}
