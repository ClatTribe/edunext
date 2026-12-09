import type { Metadata } from "next"
import HomeClient from "./HomeClient"
import MbaHomeSection, { HOME_FAQS } from "../../components/home/MbaHomeSection"

const SITE = "https://www.getedunext.com"
const TITLE = "MBA Colleges in India 2027: CAT, XAT & CMAT Cutoffs, Fees, Placements | EduNext"
const DESCRIPTION =
  "Find the right MBA college for your CAT, XAT or CMAT score. IIM and B-school cutoffs, fees, placements, application deadlines and free CAT percentile and college predictors for the 2027-29 batch."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SITE },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE, siteName: "EduNext", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
}

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EduNext",
    url: SITE,
    description: DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE}/find-colleges?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "EduNext",
    url: SITE,
    logo: `${SITE}/apple-icon.png`,
    description: "MBA admissions guidance: CAT, XAT and CMAT college cutoffs, fees, placements and predictors.",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeClient mbaSection={<MbaHomeSection />} />
    </>
  )
}
