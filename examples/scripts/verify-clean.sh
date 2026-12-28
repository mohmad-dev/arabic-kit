#!/usr/bin/env bash
# Verify each example installs and runs in a CLEAN project.
# The four unpublished packages are installed from local tarballs packed from
# the sibling package dirs; @mohmad-dev/egypt-id-js comes from npm.
# Set ARABIC_KIT_PKG_ROOT to a directory containing eg-phone-js/,
# arabic-money-js/, arabic-amount-words-js/, arabic-slug-js/ checkouts to
# verify against those instead (e.g. fresh GitHub main clones); each is
# built before packing in that mode.
# Usage: bash scripts/verify-clean.sh [typescript|invoice-workflow|react-hook-form|nextjs|nestjs ...]
set -euo pipefail

EXAMPLES_DIR="$(cd "$(dirname "$0")/.." && pwd)"
OSS_DIR="$(cd "$EXAMPLES_DIR/../.." && pwd)"
# Not /tmp: it is a small tmpfs on some machines and Next.js installs exceed it.
mkdir -p "$HOME/.cache"
WORK="$(mktemp -d "$HOME/.cache/arabic-kit-examples.XXXXXX")"
mkdir -p "$WORK/tmp" && export TMPDIR="$WORK/tmp"
echo "workdir: $WORK"
mkdir -p "$WORK/tarballs"
PKG_ROOT="${ARABIC_KIT_PKG_ROOT:-$OSS_DIR}"
echo "packing unpublished packages from: $PKG_ROOT"
for pkg in eg-phone-js arabic-money-js arabic-amount-words-js arabic-slug-js; do
  if [ -n "${ARABIC_KIT_PKG_ROOT:-}" ]; then
    (cd "$PKG_ROOT/$pkg" && npm run build >/dev/null 2>&1)
  fi
  (cd "$WORK/tarballs" && npm pack "$PKG_ROOT/$pkg" --silent >/dev/null)
done
ls "$WORK/tarballs"

SERVER_PID=""
cleanup() { [ -n "$SERVER_PID" ] && kill "$SERVER_PID" 2>/dev/null || true; }
trap cleanup EXIT

wait_for() { # url
  for _ in $(seq 1 60); do curl -sf -o /dev/null "$1" && return 0; sleep 1; done
  echo "TIMEOUT waiting for $1" >&2; return 1
}
assert_contains() { # label haystack needle
  case "$2" in *"$3"*) echo "ok $1 contains: $3";; *) echo "FAIL $1 missing: $3" >&2; echo "$2" | head -c 2000 >&2; exit 1;; esac
}

run_example() {
  local name="$1"
  echo; echo "=== $name (clean copy) ==="
  cp -r "$EXAMPLES_DIR/$name" "$WORK/$name"
  cd "$WORK/$name"
  # Point unpublished ranges at the local tarballs (only those this example uses).
  WORK="$WORK" node -e '
    const fs = require("fs");
    const p = JSON.parse(fs.readFileSync("package.json", "utf8"));
    for (const pkg of ["eg-phone-js", "arabic-money-js", "arabic-amount-words-js", "arabic-slug-js"]) {
      const name = "@mohmad-dev/" + pkg;
      if (p.dependencies?.[name]) p.dependencies[name] = `file:${process.env.WORK}/tarballs/mohmad-dev-${pkg}-0.1.0.tgz`;
    }
    fs.writeFileSync("package.json", JSON.stringify(p, null, 2));
  '
  npm install --no-audit --no-fund --loglevel=error
  npm ls @mohmad-dev/egypt-id-js 2>/dev/null | head -3 || true

  case "$name" in
    typescript|invoice-workflow|react-hook-form)
      npm test
      ;;
    nextjs)
      npm run build
      PORT=3211 npm start -- -p 3211 >"$WORK/nextjs.log" 2>&1 &
      SERVER_PID=$!
      wait_for http://localhost:3211/
      local page valid invalid
      page="$(curl -s http://localhost:3211/)"
      assert_contains "nextjs page total" "$page" "2,509.13 ج.م."
      assert_contains "nextjs page tafqeet" "$page" "فقط ألفان وخمسمائة وتسعة"
      assert_contains "nextjs page slug" "$page" "fatwra-shrka-alnyl-lltjara-inv-2026-001"
      valid="$(curl -s -X POST http://localhost:3211/api/validate -H 'content-type: application/json' \
        -d '{"nationalId":"29901150101234","mobile":"0101 234 5678"}')"
      echo "POST /api/validate (valid) => $valid"
      assert_contains "nextjs api masked id" "$valid" '"masked":"299*********34"'
      assert_contains "nextjs api e164" "$valid" '"e164":"+201012345678"'
      invalid="$(curl -s -w ' HTTP:%{http_code}' -X POST http://localhost:3211/api/validate \
        -H 'content-type: application/json' -d '{"nationalId":"123","mobile":"01312345678"}')"
      echo "POST /api/validate (invalid) => $invalid"
      assert_contains "nextjs api invalid status" "$invalid" "HTTP:422"
      assert_contains "nextjs api invalid reason" "$invalid" '"reason":"invalid-prefix"'
      kill "$SERVER_PID"; SERVER_PID=""
      ;;
    nestjs)
      npm run build
      PORT=3212 npm start >"$WORK/nestjs.log" 2>&1 &
      SERVER_PID=$!
      wait_for http://localhost:3212/invoice
      local invoice valid
      invoice="$(curl -s http://localhost:3212/invoice)"
      echo "GET /invoice => $invoice"
      assert_contains "nestjs invoice total" "$invoice" '"total":"2,509.13 ج.م."'
      assert_contains "nestjs invoice tafqeet" "$invoice" "فقط ألفان وخمسمائة وتسعة"
      assert_contains "nestjs invoice slug" "$invoice" "fatwra-shrka-alnyl-lltjara-inv-2026-001"
      valid="$(curl -s -X POST http://localhost:3212/validate -H 'content-type: application/json' \
        -d '{"nationalId":"29901150101234","mobile":"0101 234 5678"}')"
      echo "POST /validate => $valid"
      assert_contains "nestjs masked id" "$valid" '"masked":"299*********34"'
      assert_contains "nestjs e164" "$valid" '"e164":"+201012345678"'
      kill "$SERVER_PID"; SERVER_PID=""
      ;;
  esac
  echo "=== $name PASSED ==="
}

if [ "$#" -gt 0 ]; then TARGETS=("$@"); else TARGETS=(typescript invoice-workflow react-hook-form nextjs nestjs); fi
for t in "${TARGETS[@]}"; do run_example "$t"; done
echo; echo "ALL EXAMPLES PASSED (clean installs; tarballs for unpublished, npm for egypt-id-js)"
echo "artifacts kept at: $WORK"
