// Structured data for non-MBA college pages. MBA colleges already get this
// from MbaSeoBlock, so this renders nothing for them.
import { isManagementCollege, cleanLocation } from "../../lib/collegeSeo"

const SITE = "https://www.getedunext.com"

const SECTION_NAME: Record<string, string> = {
  overview: "Overview",
  "course-and-fees": "Courses & Fees",
  admission: "Admission",
  cutoff: "Cutoff",
  placement: "Placement",
}

export default function CollegeJsonLd({
  slug,
  college,
  section,
}: {
  slug: string
  college: { college_name?: string | null; location?: unknown; about?: string | null; image?: string | null }
  section: keyof typeof SECTION_NAME
}) {
  const name = college?.college_name?.trim()
  if (!name || isManagementCollege(slug, name)) return null

  const base = `${SITE}/college/${slug}`
  const pageUrl = section === "overview" ? base : `${base}/${section}`
  const location = cleanLocation(college.location)

  const org: Record<string, unknown> = {
    "@type": "CollegeOrUniversity",
    "@id": `${base}#college`,
    name,
    url: base,
  }
  if (location) org.address = { "@type": "PostalAddress", addressLocality: location, addressCountry: "IN" }
  if (college.about && college.about.length > 40) org.description = college.about.slice(0, 300)
  if (college.image && /^https:\/\//.test(college.image)) org.image = college.image

  const crumbs = [
    { name: "Home", item: SITE },
    { name, item: base },
    ...(section === "overview" ? [] : [{ name: SECTION_NAME[section], item: pageUrl }]),
  ]

  const graph = [
    org,
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
    },
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  )
}
