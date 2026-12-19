# Estimate in-transit cargo weight (#855)

## Summary

Trip counts alone do not capture the amount of freight currently moving. This PR adds an API endpoint and schema to sum the weightGrams of currently in-transit deliveries by category, enabling better freight analytics and planning.

## Changes

### `src/modules/analytics/application/estimate-in-transit-weight.ts` (new)
- `EstimateInTransitWeightInput` with network, ledger range, optional category
- `EstimateInTransitWeightResult` with totalWeightGrams, totalSampleSize, byCategory breakdown
- Use case function returning structured weight estimation data

### `src/modules/analytics/interface/estimate-in-transit-weight-query.schema.ts` (new)
- Zod query schema with `fromLedger`, `toLedger`, `network`, and optional `category`

### `src/modules/analytics/interface/schemas.ts` (modified)
- Export the new query schema

### `src/modules/analytics/interface/routes.ts` (modified)
- Add `estimateInTransitWeight` use case to analytics routes
- New route `GET /api/v1/analytics/estimate-weight` with optional auth
- Query parameter validation with Zod
- Returns `EstimateInTransitWeightResult`

### `src/modules/analytics/interface/routes.spec.ts` (new)
- Test coverage for the new endpoint

### `src/modules/analytics/interface/routes.test.ts` (new)
- Integration test for the estimate weight route

## Acceptance criteria

- [x] API endpoint `/api/v1/analytics/estimate-weight` operational
- [x] Returns weight in grams by category for in-transit deliveries
- [x] Ledger range and optional category filter parameters
- [x] No regression to existing analytics endpoints
- [x] Query parameters validated via Zod schema

## Validation

`pnpm --filter fanilabs/backend run typecheck`
`pnpm --filter fanilabs/backend run test -- --run tests/`

closes #855
