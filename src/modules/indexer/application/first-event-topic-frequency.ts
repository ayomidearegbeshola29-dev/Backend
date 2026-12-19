import type { EventTopicFrequency, EventTopicFrequencyReader } from '../domain/index.js';

export interface FirstEventTopicFrequencyDeps {
  eventTopicFrequencyReader: EventTopicFrequencyReader;
}

export interface FirstEventTopicFrequencyInput {
  network: string;
  /** Inclusive lower bound on `ledgerSeq`. */
  fromLedger: number;
  /** Inclusive upper bound on `ledgerSeq`; must be >= `fromLedger` (validated at the HTTP boundary). */
  toLedger: number;
}

/**
 * Counts stored events per `(contractName, primaryTopic)` within a ledger
 * interval, returning only those first observed at or after `fromLedger`.
 * Events without a primary topic land in the `null` bucket.
 */
export function createFirstEventTopicFrequencyUseCase(deps: FirstEventTopicFrequencyDeps) {
  return async function firstEventTopicFrequency(
    input: FirstEventTopicFrequencyInput,
  ): Promise<EventTopicFrequency[]> {
    return deps.eventTopicFrequencyReader.firstByPrimaryTopic({
      network: input.network,
      fromLedger: input.fromLedger,
      toLedger: input.toLedger,
    });
  };
}
