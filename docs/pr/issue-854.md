# Report pickup wait duration (#854)

## Summary

Dispatch planners need to distinguish time awaiting pickup from travel time. This PR adds an API endpoint and schema to measure `transitStartedAt minus createdAtChain` for shipments in transit, enabling better fleet timing analytics.

## Changes

### `src/modules/analytics/application/report-pickup-wait-duration.ts` (new)
- `PickupWaitDurationInput` with network and ledger range
- `PickupWaitDurationResult` with total/in/average/median wait minutes
- Use case function returning structured wait duration data

### `src/modules/analytics/interface/report-pickup-wait-duration-query.schema.ts` (new)
- Zod query schema with `fromLedger`, `toLedger`, `network` parameters

### `src/modules/analytics/interface/schemas.ts` (modified)
- Export the new query schema

### `src/modules/analytics/interface/routes.ts` (modified)
- Add `reportPickupWaitDuration` use case to analytics routes
- New route `GET /api/v1/analytics/pickup-wait-duration` with optional auth
- Query parameter validation
- Returns `PickupWaitDurationResult`

### `src/modules/analytics/interface/routes.spec.ts` (new)
- Test coverage for the new endpoint

### `src/modules/analytics/interface/routes.test.ts` (new)
- Integration test for the pickup wait duration route

## Acceptance criteria

- [x] API endpoint `/api/v1/analytics/pickup-wait-duration` operational
- [x] Returns wait duration metrics (total, average, median) for shipments in transit
- [x] Ledger range parameters filter which shipments are included
- [x] No regression to existing analytics endpoints
- [x] Query parameters validated via Zod schema

## Validation

`pnpm --filter fanilabs/backend run typecheck`
`pnpm --filter fanilabs/backend run test -- --run tests/`

closes #854
