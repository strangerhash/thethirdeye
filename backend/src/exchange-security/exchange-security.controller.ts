import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ExchangeSecurityService } from './exchange-security.service';

@Controller('api/exchange-security')
@UseGuards(JwtAuthGuard)
export class ExchangeSecurityController {
  constructor(private service: ExchangeSecurityService) {}

  @Post('events/trade')
  async reportTrade(@Body() body: { symbol: string; side: string; quantity: number; price: number }) {
    try {
      return await this.service.reportTradeEvent(body);
    } catch {
      return { error: 'Failed to report trade event' };
    }
  }

  @Get('orderbook/:symbol/anomaly')
  async orderbookAnomaly(@Param('symbol') symbol: string) {
    try {
      return await this.service.checkOrderBookAnomaly(symbol);
    } catch {
      return { error: 'Failed to check order book anomaly' };
    }
  }
}
