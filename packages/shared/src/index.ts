export interface MockMarketSeries {
  symbol: string;
  name: string;
  assetClass: string;
  prices: number[];
}

export interface AssetSummary {
  symbol: string;
  name: string;
  assetClass: string;
  currentPrice: number;
}

export interface MockMarketFilters {
  symbol?: string;
  assetClass?: string;
}

const MARKET_SERIES: MockMarketSeries[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    assetClass: 'equity',
    prices: [174.2, 176.1, 175.8, 177.5, 178.4, 179.2, 180.0, 181.5, 180.9, 182.3, 183.1, 184.0, 183.6, 185.4, 186.8]
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    assetClass: 'equity',
    prices: [410, 412, 414, 413, 416, 418, 419, 421, 423, 422, 425, 427, 428, 430, 432]
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    assetClass: 'crypto',
    prices: [61000, 61800, 61500, 62200, 62800, 63000, 63600, 64000, 63800, 64500, 64800, 65100, 65500, 66000, 66400]
  }
];

function normalizeFilters(filters: MockMarketFilters = {}): Required<MockMarketFilters> {
  return {
    symbol: filters.symbol?.trim().toUpperCase() ?? '',
    assetClass: filters.assetClass?.trim().toLowerCase() ?? ''
  };
}

function matchesFilters(series: MockMarketSeries, filters: Required<MockMarketFilters>): boolean {
  const symbolMatches = filters.symbol === '' || series.symbol === filters.symbol;
  const assetClassMatches = filters.assetClass === '' || series.assetClass === filters.assetClass;

  return symbolMatches && assetClassMatches;
}

export class MockMarketDataProvider {
  listAssets(filters?: MockMarketFilters): AssetSummary[] {
    const normalizedFilters = normalizeFilters(filters);

    return MARKET_SERIES.filter((series) => matchesFilters(series, normalizedFilters))
      .map((series) => ({
        symbol: series.symbol,
        name: series.name,
        assetClass: series.assetClass,
        currentPrice: series.prices[series.prices.length - 1]
      }))
      .sort((left, right) => left.symbol.localeCompare(right.symbol));
  }

  listSeries(filters?: MockMarketFilters): MockMarketSeries[] {
    const normalizedFilters = normalizeFilters(filters);

    return MARKET_SERIES.filter((series) => matchesFilters(series, normalizedFilters)).map((series) => ({
      symbol: series.symbol,
      name: series.name,
      assetClass: series.assetClass,
      prices: [...series.prices]
    }));
  }
}