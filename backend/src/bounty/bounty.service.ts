import { Injectable } from '@nestjs/common';

export interface BountyConfig {
  programUrl?: string;
  poolUsd?: number;
  managedTriage?: boolean;
  criticalMax?: number;
  highMax?: number;
}

@Injectable()
export class BountyService {
  private config: BountyConfig = {};

  getConfig() {
    return {
      config: this.config,
      message: 'Configure IMMUNEFI_PROGRAM_URL and bounty pool in env or via POST /api/bounty/config (auth)',
    };
  }

  updateConfig(updates: Partial<BountyConfig>) {
    if (updates.programUrl !== undefined) this.config.programUrl = updates.programUrl;
    if (updates.poolUsd !== undefined) this.config.poolUsd = Number(updates.poolUsd);
    if (updates.managedTriage !== undefined) this.config.managedTriage = Boolean(updates.managedTriage);
    if (updates.criticalMax !== undefined) this.config.criticalMax = Number(updates.criticalMax);
    if (updates.highMax !== undefined) this.config.highMax = Number(updates.highMax);
    return { config: this.config };
  }
}
