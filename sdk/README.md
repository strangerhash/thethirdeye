# TheThirdEye SDK (Internal Teams)

Minimal client for TheThirdEye REST API. Use from Node.js or browser with credentials (cookie or Bearer token).

## Install

```bash
npm install
```

## Usage

```ts
import { TheThirdEyeClient } from './client';

const client = new TheThirdEyeClient('http://localhost:4000', { token: 'YOUR_JWT' });

const summary = await client.getRiskSummary();
const validation = await client.getControlValidation();
```

## API base URL

Set `BASE_URL` env or pass to constructor. Authenticate via login first to obtain JWT, or use cookie in browser.

## Endpoints covered

- Risk dashboard summary
- Control validation (compliance posture score)
- API info (GET /api)

## WebSocket

Real-time alerts and dashboard updates can be added via WebSocket in a future release; currently use polling or REST.
