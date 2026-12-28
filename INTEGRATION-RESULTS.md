# arabic-kit integration results — 2026-12-29

Method: rebuilt + `npm pack`ed all 5 packages (eg-phone-js 0.1.0 13.3kB,
arabic-slug-js 0.1.0 11.3kB, arabic-money-js 0.1.0 37.7kB,
arabic-amount-words-js 0.1.0 7.3kB, egypt-id-js 1.29.0+error-catalog 43.7kB
from staging tree == main src), simulated publish (file: deps swapped to
semver ^1.29.0/^0.1.0 in a copy), packed arabic-kit 0.1.0 (42 files, 6.2kB),
installed all 6 tarballs into a clean consumer.

## Pass
- Guard: `node scripts/check-publish.mjs` in real tree exits 1 listing all 5
  file: deps; exits 0 after semver swap. Note: `npm install <tarball>`
  rewrites deps to file:../tarballs/... — guard correctly catches that too.
- ESM + CJS root: 10 namespaces (5 long + 5 aliases). All 5 subpaths resolve
  in both formats; slug default export preserved.
- Live calls via subpaths: parseEgyptId Cairo/1999-01-15 (fabricated),
  getEgyptIdErrorMessage EN+AR, toE164 +201112345678, formatMoney EGP+QAR,
  numberToArabicWords(42), arabicSlug, makeUniqueSlug -> hello-world-2.
- Types: test-d/types.ts compiles strict under moduleResolution nodenext.
- Own test suite: 9/9.

## Findings
1. P1 (in egypt-id-js, surfaces through kit): getEgyptIdErrorMessage
   ("constructor"/"toString") returns inherited function, not null.
   Fix before v1.30.0 — see release-notes-v1.30.0-rc.md. Same class in
   arabic-money-js / arabic-amount-words-js per QA.
2. Types under legacy moduleResolution node10: subpaths unresolvable
   (exports-only). Expected for exports-map packages; document NodeNext/
   bundler requirement in README if not already.
3. egypt-id dep currently file:../egypt-id-js-release = stale 1.28.0 tree
   (no ./zod, no error catalog). Publish swap must use ^1.30.0 after RC,
   not ^1.29.0, or kit users miss the catalog. Kit also does not re-export
   egypt-id-js/zod subpath — decide: add ./egypt-id-zod subpath or document
   direct import.
4. Publish order: 4 unpublished packages first, egypt-id 1.30.0, kit last
   (deps must exist on registry). Mohamed 2FA session; tokens expire
   2026-12-31–2027-01-01.
