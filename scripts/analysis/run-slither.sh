#!/usr/bin/env bash
# Run Slither on contracts (local dev)
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"
mkdir -p reports
if command -v slither &>/dev/null && [ -d "contracts" ] && [ -n "$(ls -A contracts/*.sol 2>/dev/null)" ]; then
  slither contracts --json reports/slither-report.json --print human-summary || true
else
  echo "Slither not installed or no contracts. Install: pip install slither-analyzer"
  exit 0
fi
