/**
 * VERIFIED impact records only. A record is added when the work has really happened
 * and been checked (planting record, distribution record, bank record).
 * Leave these empty until then: the website then says "Our journey is just beginning."
 */
export type ImpactRecord = { ref: string; verifiedOn: string; quantity: number };
export type ContributionRecord = { ref: string; verifiedOn: string; currency: string; amount: number };
export type ImpactReport = { month: string; title: string; file: string }; // month "YYYY-MM", file in /public/reports

export const verified = {
  contributions: [] as ContributionRecord[],
  treesPlanted: [] as ImpactRecord[],
  mealsProvided: [] as ImpactRecord[],
  childrenSupported: [] as ImpactRecord[],
  initiativesCompleted: [] as ImpactRecord[],
};

export const reports: ImpactReport[] = [];
