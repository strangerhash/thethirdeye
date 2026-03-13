import { Controller, Get, Post, Body, Param, UseGuards, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { WalletService, TransactionPolicy } from './wallet.service';

@Controller('api/wallets')
@UseGuards(JwtAuthGuard)
export class WalletsController {
  constructor(private wallet: WalletService) {}

  @Get('safe/:address')
  async getSafe(@Param('address') address: string) {
    if (!address) throw new BadRequestException('Safe address required');
    const info = await this.wallet.getSafeInfo(address);
    if (!info) throw new NotFoundException('Safe not found');
    return { safe: info };
  }

  @Get('safe/:address/balances')
  async getBalances(@Param('address') address: string) {
    const balances = await this.wallet.getSafeBalances(address);
    return { balances };
  }

  @Get('policy/:walletId')
  getPolicy(@Param('walletId') walletId: string) {
    const policy = this.wallet.getPolicy(walletId);
    return { policy: policy || {} };
  }

  @Post('policy/:walletId')
  setPolicy(@Param('walletId') walletId: string, @Body() body: TransactionPolicy) {
    this.wallet.setPolicy(walletId, body);
    return { ok: true };
  }

  @Post('policy/:walletId/check')
  checkPolicy(@Param('walletId') walletId: string, @Body() body: { to: string; valueWei: string; data?: string }) {
    return this.wallet.evaluatePolicy(walletId, body);
  }
}
