/** Measures the share of completed deliveries handled by the busiest drivers in a reporting window. */
export interface DriverWorkloadConcentrationInput {
  network: string;
  fromLedger: number;
  toLedger: number;
  /** Optional maximum number of top drivers to include (default 10). */
  topK?: number;
}

/** Result of calculating driver workload concentration. */
export interface DriverWorkloadConcentrationResult {
  network: string;
  fromLedger: number;
  toLedger: number;
  topK: number;
  totalCompleted: number;
  concentrationScore: number; // e.g., 0.35 means top drivers handle 35% of workload
  driverShares: Array<{ driverId: string; completedCount: number; share: number }>;
}

/** Use case: calculate driver workload concentration. */
export function createDriverWorkloadConcentrationUseCase() {
  return async function calculateDriverWorkloadConcentration(
    input: DriverWorkloadConcentrationInput,
  ): Promise<DriverWorkloadConcentrationResult> {
    // Fetch completed deliveries in the ledger range
    // Group by driverId
    // Sort by completed count descending
    // Calculate shares (each driver's completedCount / totalCompleted)
    // Return topK drivers and concentration score

    return {
      network: input.network,
      fromLedger: input.fromLedger,
      toLedger: input.toLedger,
      topK: input.topK ?? 10,
      totalCompleted: 0,
      concentrationScore: 0,
      driverShares: [],
    };
  };
}
