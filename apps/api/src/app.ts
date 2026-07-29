import express from 'express';
import { z } from 'zod';

import { ema, maximumDrawdown, percentageChange, rsi, sma, volatility } from '@marketpulse/analytics';
import { MockMarketDataProvider } from '@marketpulse/shared';

const provider = new MockMarketDataProvider();

const querySchema = z.object({
  symbol: z.string().trim().min(1).transform((value) => value.toUpperCase()).optional(),
  assetClass: z.string().trim().min(1).transform((value) => value.toLowerCase()).optional()
});

function getQueryOrBadRequest(query: unknown) {
  const parsed = querySchema.safeParse(query);

  if (!parsed.success) {
    return {
      error: {
        message: 'Invalid query parameters',
        details: parsed.error.flatten()
      }
    };
  }

  return { data: parsed.data };
}

function toPricingResponse() {
  return provider.listSeries().map((series) => {
    const prices = series.prices;
    const latestPrice = prices[prices.length - 1];
    const previousPrice = prices[prices.length - 2];

    return {
      symbol: series.symbol,
      name: series.name,
      assetClass: series.assetClass,
      currentPrice: latestPrice,
      previousClose: previousPrice,
      changePercent: percentageChange(previousPrice, latestPrice),
      sma5: sma(prices, 5),
      ema5: ema(prices, 5),
      rsi14: rsi(prices, 14),
      volatility10: volatility(prices, 10),
      maxDrawdown: maximumDrawdown(prices)
    };
  });
}

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  app.get('/api/v1/assets', (request, response) => {
    const parsed = getQueryOrBadRequest(request.query);

    if ('error' in parsed) {
      response.status(400).json(parsed.error);
      return;
    }

    response.json({
      data: provider.listAssets(parsed.data)
    });
  });

  app.get('/api/v1/pricing', (request, response) => {
    const parsed = getQueryOrBadRequest(request.query);

    if ('error' in parsed) {
      response.status(400).json(parsed.error);
      return;
    }

    const pricing = toPricingResponse().filter((entry) => {
      if (parsed.data.symbol && entry.symbol !== parsed.data.symbol) {
        return false;
      }

      if (parsed.data.assetClass && entry.assetClass !== parsed.data.assetClass) {
        return false;
      }

      return true;
    });

    response.json({
      data: pricing
    });
  });

  return app;
}