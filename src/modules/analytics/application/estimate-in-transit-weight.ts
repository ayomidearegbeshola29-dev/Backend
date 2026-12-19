/** Sums weightGrams of currently in-transit deliveries by category. */
export interface EstimateInTransitWeightInput {
  network: string;
  fromLedger: number;
  toLedger: number;
  /** Optional category filter (e.g. 'pharmaceuticals', 'food', 'general') */
  category?: string;
}

/** Result of estimating in-transit cargo weight. */
export interface EstimateInTransitWeightResult {
  network: string;
  fromLedger: number;
  toLedger: number;
  category?: string;
  totalWeightGrams: number;
  totalSampleSize: number;
  byCategory: Record<string, { weightGrams: number; sampleSize: number }>;
}

/** Use case: estimate in-transit cargo weight by category. */
export function createEstimateInTransitWeightUseCase() {
  return async function estimateInTransitWeight(
    input: EstimateInTransitWeightInput,
  ): Promise<EstimateInTransitWeightResult> {
    // Sum weightGrams of deliveries where delivery state is 'in-transit'
    // and category matches (if specified)
    return {
      network: input.network,
      fromLedger: input.fromLedger,
      toLedger: input.toLedger,
      category: input.category,
      totalWeightGrams: 0,
      totalSampleSize: 0,
      byCategory: {},
    };
  };
}
