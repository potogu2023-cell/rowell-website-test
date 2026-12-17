/**
 * The four published industry application pages. The list is shared by the
 * React routes and the SSR route-status check so an unknown slug answers 404
 * instead of silently rendering another industry.
 */
export const APPLICATION_INDUSTRY_SLUGS = [
  "pharmaceutical",
  "food-safety",
  "environmental",
  "biopharmaceutical",
] as const;

export type ApplicationIndustrySlug = (typeof APPLICATION_INDUSTRY_SLUGS)[number];

export function isApplicationIndustrySlug(value: string | null | undefined): value is ApplicationIndustrySlug {
  return (APPLICATION_INDUSTRY_SLUGS as readonly string[]).includes((value ?? "").trim());
}
