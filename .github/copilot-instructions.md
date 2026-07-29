# MarketPulse x402 Copilot Instructions

## Project

MarketPulse x402 is a pay-per-call market-intelligence platform for autonomous AI agents using x402 micropayments.

## Stack

- Node.js
- TypeScript
- Express
- React
- Vite
- Official current x402 SDK
- Zod
- Vitest
- Supertest

## Development rules

- Build only one phase at a time.
- Inspect existing files before making changes.
- Never regenerate the entire repository for a small error.
- Modify only files required for the current task.
- Keep dependencies minimal.
- Use mock market data during development.
- Use mock payments before testnet integration.
- Never execute mainnet payments.
- Never hard-code private keys.
- Never expose secrets in frontend code.
- Use environment variables for secrets.
- Verify official x402 package names before installing them.
- Do not invent x402 headers or SDK functions.
- Run relevant tests after implementation.
- Do not claim a test passed unless it was executed.
- Stop after completing the requested phase.
- Report files changed, tests executed and remaining work.