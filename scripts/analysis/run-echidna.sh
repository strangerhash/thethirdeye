#!/usr/bin/env bash
# Run Echidna on contracts (local dev)
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
mkdir -p reports
if command -v echidna-test &>/dev/null && [ -f "contracts/EchidnaTest.sol" ]; then
  echidna-test contracts/EchidnaTest.sol --contract EchidnaTest --format json > reports/echidna-report.json 2>&1 || true
else
  echo "Echidna not installed or no test contract. Install Foundry: foundryup"
  exit 0
fi
