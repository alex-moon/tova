# Plan 429 — clear the dependency security scans

## Motivation

[#429](https://github.com/alex-moon/tova/issues/429): the post-merge `scans` job on
`main` (run 49513371677) is red. `better-npm-audit` fails on high/critical
production advisories, and `osv-scanner` reports 36 known vulnerabilities across
12 packages. Issue #429 asks for the Mongoose fix; this plan covers the full
scans gate so `main` stops blocking deploys.

## Decisions

- **Direct upgrades.** `http-proxy-middleware` 3.0.11, `mongoose` 9.13.5 (which
  pulls patched `mongodb` 7.9.1), and direct `mongodb` 7.10.0 in the server and
  migrations workspaces. `mongodb-memory-server` 12.0.0 keeps the dev test tree
  on the patched driver.
- **Archiver stays on 7.0.1.** Archiver 8 is ESM-only and breaks Jest's CJS
  module loader; its transitive findings clear through overrides instead.
- **Global overrides** pin `glob` 14.0.9, `minimatch` 11.0.13, and `mongodb`
  7.10.0 so the migration tooling, jest, archiver-utils, and readdir-glob all
  resolve patched versions.
- **Retire accepted risks.** Every previously ignored OSV finding is now fixed,
  so `osv-scanner.toml` is deleted rather than refreshed.
- **Mongoose 9 type tightening.** One source filter uses a literal status type;
  test fixtures use schema-valid unions/casts. A stale `messages: []` field in a
  Session fixture was removed.

## Done

- [x] Direct dependency bumps applied and lockfile updated
- [x] Mongoose 9 typecheck/runtime compatibility fixes
- [x] Migration loader verified against a fresh database
- [x] `npm run audit` exits 0
- [x] `osv-scanner` on package-lock.json exits 0
- [x] `npm run ci` green (124 suites, 1629 tests)

## Follow-ups

- Mongoose 9 logs deprecation warnings for `new: true` in six
  `findOneAndUpdate` calls; not changed in this ticket.
