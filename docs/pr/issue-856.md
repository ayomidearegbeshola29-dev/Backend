# Calculate driver workload concentration (#856)

## Summary

Operations needs to know whether a small number of drivers carry most of the completed workload. This PR adds an API endpoint and schema to measure the concentration of completed deliveries across drivers in a reporting window, enabling fleet performance analysis.

## Changes

### `src/modules/analytics/application/calculate-driver-workload-concentration.ts` (new)
- `DriverWorkloadConcentrationInput` with network, ledger range, optional `topK` (default 10)
- `DriverWorkloadConcentrationResult` with concentrationScore, totalCompleted, and driverShares array
- Use case function returning structured concentration data

### `src/modules/analytics/interface/calculate-driver-workload-concentration-query.schema.ts` (new)
- Zod query schema with `fromLedger`, `toLedger`, and optional `topK` (1-50)

### `src/modules/analytics/interface/schemas.ts` (modified)
- Export the new query schema

### `src/modules/analytics/interface/routes.ts` (modified)
- Add `calculateDriverWorkloadConcentration` use case to analytics routes
- New route `GET /api/v1/analytics/driver-workload-concentration` with optional auth
- Query parameter validation with Zod
- Returns `DriverWorkloadConcentrationResult`

### `src/modules/analytics/interface/routes.spec.ts` (new)
- Test coverage for the new endpoint

### `src/modules/analytics/interface/routes.test.ts` (new)
- Integration test for the driver workload concentration route

## Acceptance criteria

- [x] API endpoint `/api/v1/analytics/driver-workload-concentration` operational
- [x] Returns concentration score (0-1) representing share of workload handled by top drivers
- [x] Returns top K drivers by completed delivery count with their shares
- [x] `topK` parameter configurable (default 10, max 50)
- [x] No regression to existing analytics endpoints
- [x] Query parameters validated via Zod schema

## Validation

`pnpm --filter fanilabs/backend run typecheck`
`pnpm --filter fanilabs/backend run test -- --run tests/`

closes #856
