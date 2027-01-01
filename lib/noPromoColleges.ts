// Colleges whose own /college/<slug> pages must not carry promotions for other
// institutes (for example the First Bridge Business School banner). Add a slug
// here when a college asks for its pages to be free of third-party promotions.
const NO_PROMO_SLUGS = new Set<string>([
  // MABS asked for this on 24 Dec 2026.
  "maharaja-agrasen-business-school-new-delhi",
])

export function showsThirdPartyPromos(slug: string): boolean {
  return !NO_PROMO_SLUGS.has(slug)
}
