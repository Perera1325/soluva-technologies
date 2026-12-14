/**
 * Published client reviews. Add a review here only after the client has sent it
 * (see the "client-feedback" form in Netlify) and agreed to publication.
 */
export type Review = { name: string; role?: string; company?: string; country?: string; service: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

export const reviews: Review[] = [];
