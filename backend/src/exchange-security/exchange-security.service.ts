import { Injectable } from '@nestjs/common';

const baseUrl = process.env.SOLIDUS_API_URL || '';
const apiKey = process.env.SOLIDUS_API_KEY || '';

@Injectable()
export class ExchangeSecurityService {
  async reportTradeEvent(event: { symbol: string; side: string; quantity: number; price: number }) {
    if (!baseUrl || !apiKey) return { ok: true };
    try {
      const res = await fetch(`${baseUrl}/v1/events/trade`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify(event),
      });
      if (!res.ok) throw new Error(await res.text());
      const data = (await res.json()) as { id?: string };
      return { ok: true, id: data.id };
    } catch (e) {
      console.warn('Exchange security reportTradeEvent:', e);
      return { ok: false };
    }
  }

  async checkOrderBookAnomaly(symbol: string) {
    if (!baseUrl || !apiKey) return { symbol, anomalous: false, reason: 'Exchange security not configured' };
    try {
      const res = await fetch(`${baseUrl}/v1/orderbook/${encodeURIComponent(symbol)}/anomaly`, {
        headers: { Authorization: `Bearer ${apiKey}` },
      });
      if (!res.ok) throw new Error(await res.text());
      return (await res.json()) as { symbol: string; anomalous: boolean; score?: number; reason?: string };
    } catch (e) {
      console.warn('Exchange security checkOrderBookAnomaly:', e);
      return { symbol, anomalous: false, reason: String(e) };
    }
  }
}
