function assertValidWindow(values: readonly number[], period: number): void {
  if (!Number.isInteger(period) || period <= 0) {
    throw new RangeError('period must be a positive integer');
  }

  if (values.length < period) {
    throw new RangeError('not enough values for the requested period');
  }
}

function mean(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function standardDeviation(values: readonly number[]): number {
  const average = mean(values);
  const variance = mean(values.map((value) => (value - average) ** 2));

  return Math.sqrt(variance);
}

export function percentageChange(previous: number, current: number): number {
  if (previous === 0) {
    throw new RangeError('previous value cannot be zero');
  }

  return ((current - previous) / Math.abs(previous)) * 100;
}

export function sma(values: readonly number[], period: number): number {
  assertValidWindow(values, period);

  return mean(values.slice(values.length - period));
}

export function ema(values: readonly number[], period: number): number {
  assertValidWindow(values, period);

  let emaValue = sma(values.slice(0, period), period);
  const multiplier = 2 / (period + 1);

  for (let index = period; index < values.length; index += 1) {
    emaValue = (values[index] - emaValue) * multiplier + emaValue;
  }

  return emaValue;
}

export function rsi(values: readonly number[], period: number): number {
  assertValidWindow(values, period + 1);

  const recentValues = values.slice(values.length - (period + 1));
  let gainTotal = 0;
  let lossTotal = 0;

  for (let index = 1; index < recentValues.length; index += 1) {
    const change = recentValues[index] - recentValues[index - 1];

    if (change >= 0) {
      gainTotal += change;
    } else {
      lossTotal += Math.abs(change);
    }
  }

  const averageGain = gainTotal / period;
  const averageLoss = lossTotal / period;

  if (averageLoss === 0) {
    return 100;
  }

  if (averageGain === 0) {
    return 0;
  }

  const relativeStrength = averageGain / averageLoss;

  return 100 - 100 / (1 + relativeStrength);
}

export function volatility(values: readonly number[], period: number): number {
  assertValidWindow(values, period + 1);

  const recentValues = values.slice(values.length - (period + 1));
  const returns = recentValues.slice(1).map((value, index) => (value - recentValues[index]) / recentValues[index]);

  return standardDeviation(returns) * 100;
}

export function maximumDrawdown(values: readonly number[]): number {
  if (values.length < 2) {
    throw new RangeError('at least two values are required');
  }

  let peak = values[0];
  let maxDrawdown = 0;

  for (const value of values.slice(1)) {
    if (value > peak) {
      peak = value;
    }

    const drawdown = (value - peak) / peak;

    if (drawdown < maxDrawdown) {
      maxDrawdown = drawdown;
    }
  }

  return maxDrawdown * 100;
}