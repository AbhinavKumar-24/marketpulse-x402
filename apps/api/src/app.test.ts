import request from 'supertest';
import { describe, expect, it } from 'vitest';

import { createApp } from './app.js';

describe('API', () => {
  const app = createApp();

  it('returns health', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  it('returns assets', async () => {
    const response = await request(app).get('/api/v1/assets');

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ symbol: 'AAPL', currentPrice: expect.any(Number) })
      ])
    );
  });

  it('returns pricing', async () => {
    const response = await request(app).get('/api/v1/pricing').query({ symbol: 'AAPL' });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0]).toMatchObject({
      symbol: 'AAPL',
      assetClass: 'equity'
    });
  });

  it('rejects invalid query values', async () => {
    const response = await request(app).get('/api/v1/assets').query({ symbol: '' });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Invalid query parameters');
  });
});