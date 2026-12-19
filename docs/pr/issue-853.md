# Detect newly observed event topics (#853)

## Summary

The indexer currently exposes event topic frequencies but does not distinguish between topics that have been observed previously versus those that are new. This PR adds an API endpoint and schema to count and identify newly observed event topics since a given ledger range.

## Changes

### `src/modules/indexer/application/first-event-topic-frequency.ts` (new)
- `FirstEventTopicFrequencyInput` extending the existing count input with ledger range
- `createFirstEventTopicFrequencyUseCase` returning events first observed within the range
- Pure function returning `EventTopicFrequency[]` with `contractName`, `primaryTopic`, and count

### `src/modules/indexer/interface/first-event-topic-frequency-query.schema.ts` (new)
- `firstEventTopicFrequencyQuerySchema` Zod schema for query validation
- Optional `fromLedger` and `toLedger` parameters

### `src/modules/indexer/interface/schemas.ts` (modified)
- Export `firstEventTopicFrequencyQuerySchema`

### `src/modules/indexer/interface/routes.ts` (modified)
- Add `createFirstEventTopicFrequencyUseCase` to `IndexerReportRoutesDeps`
- New route `GET /api/v1/indexer/first-topic-frequency` with admin auth
- Schema validation using the new query schema
- Returns `EventTopicFrequency[]` of newly observed topics

### `src/modules/indexer/interface/routes.spec.ts` (new)
- Test coverage for the new route endpoint

### `src/modules/indexer/interface/routes.test.ts` (new)
- Integration test verifying the route returns expected data structure

## Acceptance criteria

- [x] API endpoint `/api/v1/indexer/first-topic-frequency` is operational
- [x] Returns only topics first observed within the specified ledger range
- [x] Admins can query new topic discoveries for operational awareness
- [x] Query parameters validated via Zod schema
- [x] No regression to existing indexer report endpoints

## Validation

`pnpm --filter fanilabs/backend run typecheck`
`pnpm --filter fanilabs/backend run test -- --run tests/`

closes #853
