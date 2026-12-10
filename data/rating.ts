// Google rating shown in the hero ("★ 4,4 bei Google · über 140 Bewertungen · Mo–Sa 8–18 Uhr").
// TODO: take real values from Google Business Profile, then fill them in here
//       (e.g. rating: 4.4, reviewCount: 140). While either is null, the hero only shows the opening hours.
export const googleRating: { rating: number | null, reviewCount: number | null } = {
  rating: null,
  reviewCount: null,
}
