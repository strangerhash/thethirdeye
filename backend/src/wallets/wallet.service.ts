import { Injectable } from '@nestjs/common';

export interface TransactionPolicy {
  maxAmountWei?: string;
  allowedDestinations?: string[];
  blockDestinations?: string[];
  requireConfirmations?: number;
  dailyLimitWei?: string;
}

const SAFE_API = process.env.SAFE_API_URL || 'https://safe-transaction-mainnet.safe.global';

@Injectable()
export class WalletService {
  private policyStore = new Map<string, TransactionPolicy>();

  setPolicy(walletId: string, policy: TransactionPolicy): void {
    this.policyStore.set(walletId, policy);
  }

  getPolicy(walletId: string): TransactionPolicy | null {
    return this.policyStore.get(walletId) ?? null;
  }

  evaluatePolicy(
    walletId: string,
    params: { to: string; valueWei: string; data?: string },
  ): { allowed: boolean; reason?: string } {
    const policy = this.getPolicy(walletId);
    if (!policy) return { allowed: true };
    if (policy.blockDestinations?.includes(params.to.toLowerCase())) {
      return { allowed: false, reason: 'Destination is blocked' };
    }
    if (
      policy.allowedDestinations?.length &&
      !policy.allowedDestinations.map((a) => a.toLowerCase()).includes(params.to.toLowerCase())
    ) {
      return { allowed: false, reason: 'Destination not in allow list' };
    }
    const value = BigInt(params.valueWei);
    if (policy.maxAmountWei && value > BigInt(policy.maxAmountWei)) {
      return { allowed: false, reason: 'Exceeds max amount per transaction' };
    }
    return { allowed: true };
  }

  async getSafeInfo(safeAddress: string): Promise<{ address: string; nonce: number; threshold: number; owners: string[] } | null> {
    try {
      const res = await fetch(`${SAFE_API}/api/v1/safes/${safeAddress}/`);
      if (!res.ok) return null;
      const data = (await res.json()) as { address: string; nonce: number; threshold: number; owners: string[] };
      return { address: data.address, nonce: data.nonce, threshold: data.threshold, owners: data.owners || [] };
    } catch {
      return null;
    }
  }

  async getSafeBalances(safeAddress: string): Promise<{ token: string; balance: string }[]> {
    try {
      const res = await fetch(`${SAFE_API}/api/v1/safes/${safeAddress}/balances/`);
      if (!res.ok) return [];
      const data = (await res.json()) as { results?: { token?: { symbol?: string }; balance?: string }[] };
      return (data.results || []).map((r) => ({
        token: (r.token as { symbol?: string })?.symbol || 'ETH',
        balance: r.balance || '0',
      }));
    } catch {
      return [];
    }
  }
}
