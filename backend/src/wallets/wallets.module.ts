import { Module } from '@nestjs/common';
import { WalletsController } from './wallets.controller';
import { WalletService } from './wallet.service';

@Module({
  controllers: [WalletsController],
  providers: [WalletService],
  exports: [WalletService],
})
export class WalletsModule {}
