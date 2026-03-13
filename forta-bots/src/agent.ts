/**
 * TheThirdEye - Forta detection bots
 * Protocol-specific detection, flash loan patterns, governance anomalies
 */
import type { BlockEvent, TransactionEvent, Finding } from 'forta-agent';

const FLASH_LOAN_BORROW_TOPIC = '0x631042c832b07452973831137f2d73e395028b44b250dedc5ee0e0a9cd37f5a0';
const LARGE_VALUE_THRESHOLD = BigInt('1000000000000000000000'); // 1000 ETH wei

export function provideHandleTransaction() {
  return async (tx: TransactionEvent): Promise<Finding[]> => {
    const findings: Finding[] = [];

    for (const log of tx.logs) {
      if (log.topics[0] === FLASH_LOAN_BORROW_TOPIC) {
        findings.push({
          name: 'Flash Loan Detected',
          description: 'Large flash loan borrow in single transaction',
          alertId: 'FORTA-FLASH-LOAN',
          severity: 2,
          type: 1,
          metadata: {
            txHash: tx.hash,
            from: tx.from,
            to: tx.to || '',
          },
        } as Finding);
      }
    }

    if (tx.transaction.value && BigInt(tx.transaction.value) >= LARGE_VALUE_THRESHOLD) {
      findings.push({
        name: 'Large Value Transfer',
        description: `Transfer >= 1000 ETH wei (${tx.transaction.value})`,
        alertId: 'FORTA-LARGE-TRANSFER',
        severity: 2,
        type: 1,
        metadata: {
          txHash: tx.hash,
          value: String(tx.transaction.value),
        },
      } as Finding);
    }

    return findings;
  };
}

export function provideHandleBlock() {
  return async (_block: BlockEvent): Promise<Finding[]> => {
    return [];
  };
}

export default {
  provideHandleTransaction,
  provideHandleBlock,
};
