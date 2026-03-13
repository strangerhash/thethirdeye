import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { BountyController } from './bounty.controller';
import { BountyService } from './bounty.service';

@Module({
  imports: [AuthModule],
  controllers: [BountyController],
  providers: [BountyService],
})
export class BountyModule {}
