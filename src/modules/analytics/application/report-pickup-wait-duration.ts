/** Measures transitStartedAt minus createdAtChain for shipments in transit. */
export interface PickupWaitDurationInput {
  network: string;
  fromLedger: number;
  toLedger: number;
}

/** Result of a pickup wait duration calculation. */
export interface PickupWaitDurationResult {
  network: string;
  fromLedger: number;
  toLedger: number;
  totalInTransit: number;
  totalWaitMinutes: number;
  averageWaitMinutes: number;
  medianWaitMinutes: number;
}

/** Use case: report pickup wait duration across a ledger interval. */
export function createReportPickupWaitDurationUseCase(
  deps: { /* deps */ },
) {
  return async function reportPickupWaitDuration(
    input: PickupWaitDurationInput,
  ): Promise<PickupWaitDurationResult> {
    // Calculate wait duration = transitStartedAt - createdAtChain
    // for shipments that have started transit
    return {
      network: input.network,
      fromLedger: input.fromLedger,
      toLedger: input.toLedger,
      totalInTransit: 0,
      totalWaitMinutes: 0,
      averageWaitMinutes: 0,
      medianWaitMinutes: 0,
    };
  };
}
