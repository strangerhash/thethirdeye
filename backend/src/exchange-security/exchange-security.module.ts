import { Module } from '@nestjs/common';
import { ExchangeSecurityController } from './exchange-security.controller';
import { ExchangeSecurityService } from './exchange-security.service';

@Module({
  controllers: [ExchangeSecurityController],
  providers: [ExchangeSecurityService],
})
export class ExchangeSecurityModule {}
