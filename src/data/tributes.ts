import type { ProgramId } from "@/lib/volunteer";

/**
 * APPROVED tributes only. Each entry is added by hand after review, with the consent
 * of the donor, and only when the contribution has been verified.
 * Never add private tributes, donation amounts, or invented people or photographs.
 */
export type Tribute = {
  ref: string; // memorial reference ID, e.g. "SLV-T-0001"
  name: string; // person remembered
  message: string; // dedication
  program: ProgramId;
  verifiedOn: string; // YYYY-MM-DD, date the contribution was verified
  photo?: string; // /tributes/file.jpg, only with consent
  donorName?: string; // only if the donor agreed to be named
};

export const tributes: Tribute[] = [];
