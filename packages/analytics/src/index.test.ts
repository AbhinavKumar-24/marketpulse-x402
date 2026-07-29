import { describe, expect, it } from 'vitest';

import { ema, maximumDrawdown, percentageChange, rsi, sma, volatility } from './index.js';

describe('analytics', () => {
  it('calculates percentage change', () => {
    expect(percentageChange(100, 125)).toBe(25);
  });

  it('calculates sma', () => {
    expect(sma([1, 2, 3, 4, 5], 5)).toBe(3);
  });

  it('calculates ema', () => {
    expect(ema([1, 2, 3, 4, 5, 6], 5)).toBeCloseTo(4, 10);
  });

  it('calculates rsi', () => {
    expect(rsi([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 14)).toBe(100);
  });

  it('calculates volatility', () => {
    expect(volatility([100, 110, 121, 133.1], 3)).toBeCloseTo(0, 10);
  });

  it('calculates maximum drawdown', () => {
    expect(maximumDrawdown([100, 120, 90, 95, 80, 130])).toBeCloseTo(-33.3333333333, 6);
  });
});