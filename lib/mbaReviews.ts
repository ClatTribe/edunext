// "<College> review" content for B-school /college/<slug>/reviews pages.
//
// Two layers:
//  1. EDITORIAL_REVIEWS: hand-written, sourced reviews for B-schools people search
//     "<name> review" for. Every number here must come from a source listed in
//     `sources`; update `reviewedOn` whenever you change one.
//  2. buildMbaReview(): a data-backed review for every other B-school, built only
//     from the college's own fee and placement tables (nothing is invented; a
//     pro/con is left out when the data for it is missing).
//
// Neither layer contains star ratings or student testimonials: we only show
// ratings that come from real submitted reviews.

import type { MbaFacts } from "./mbaFacts"
import { PRIVATE_BSCHOOL_REVIEWS } from "./mbaReviewsPrivate"

export interface ReviewSource {
  label: string
  url: string
}

export interface ReviewFaq {
  q: string
  a: string
}

export interface ReviewFact {
  label: string
  value: string
}

export interface MbaReview {
  slug: string
  name: string
  /** Programme being reviewed, e.g. "PGP in Technology & Business Management". */
  programme: string
  /** <title>; keep the "<name> Review" phrase at the start. */
  title: string
  description: string
  h1: string
  /** One-paragraph answer to "is it worth it?", shown first. */
  verdict: string
  /** Short label for the verdict box, e.g. "Worth it for…". */
  verdictLabel: string
  facts: ReviewFact[]
  pros: string[]
  cons: string[]
  goodFit: string[]
  notFit: string[]
  /** Free-form sections (heading + paragraphs), for curated reviews. */
  sections: { heading: string; body: string[] }[]
  faqs: ReviewFaq[]
  sources: ReviewSource[]
  /** ISO date this review was last checked against its sources. */
  reviewedOn: string
  /** Shown when Edunext has a commercial relationship with the college. */
  disclosure?: string
  editorial: boolean
  /** False when we hold neither a fee nor placement figures: the page would be thin, so keep it out of the index. */
  indexable: boolean
}

// ─── Curated reviews ─────────────────────────────────────────────────────────

const MASTERS_UNION: MbaReview = {
  slug: "masters-union",
  name: "Masters' Union",
  programme: "PGP in Technology & Business Management (PGP TBM)",
  title: "Masters' Union Review 2026: Is PGP TBM Worth It? Placements, Fees & ROI",
  description:
    "Honest Masters' Union review for 2027 aspirants: PGP TBM fees (₹29.38 lakh), 2026 placements (₹33.24 LPA average, ₹58.34 LPA top-25%), ROI, pros and cons, and who should and shouldn't join.",
  h1: "Masters' Union Review 2026: Is the PGP TBM Worth It?",
  verdictLabel: "Our verdict",
  verdict:
    "Masters' Union is a serious option if you want a hands-on, industry-taught business programme in Gurugram and can afford a fee close to ₹30 lakh. Its 2026 PGP TBM batch reported an average CTC of ₹33.24 LPA in an audited report, which is in the range of many established B-schools. The trade-offs are a young brand with a short placement history, a high fee for a 16-month programme, no published median salary in the 2026 release, and a wide gap between top and typical outcomes. If you have a CAT score that converts an older IIM or an equivalent school at a lower fee, compare carefully before paying.",
  facts: [
    { label: "Flagship programme", value: "PGP TBM: 16 months (Young Leaders Cohort: 24 months)" },
    { label: "Campus", value: "DLF Cyber Park, Gurugram, Haryana" },
    { label: "Programme fee (2027 intake)", value: "₹29.38 lakh as reported for both tracks; some listings quote up to ₹38.6 lakh with admission fee, so confirm the final figure with the school" },
    { label: "Hostel", value: "Optional, about ₹20,000 a month + GST (not in the programme fee)" },
    { label: "Admission tests", value: "MU BAAT, CAT, GMAT or GRE, then a personal interview" },
    { label: "Work experience", value: "More than 1 year for the standard track; 0-12 months for the Young Leaders Cohort" },
    { label: "Average CTC, 2026 batch", value: "₹33.24 LPA" },
    { label: "Top 25% average CTC, 2026", value: "₹58.34 LPA" },
    { label: "Highest CTC, 2026", value: "₹2.21 crore (4 offers above ₹1 crore)" },
    { label: "International offers, 2026", value: "24, averaging ₹95.4 LPA" },
    { label: "Recruiters in 2026", value: "116 organisations over 70 campus drives" },
    { label: "Placement audit", value: "B2K Analytics (formerly Brickwork Analytics), as stated by the school" },
    { label: "Status", value: "Masters' Union University under the Haryana Private Universities Act (amendment passed September 2026)" },
  ],
  pros: [
    "Audited placement report with a ₹33.24 LPA average for 2026, and a top-quartile average of ₹58.34 LPA.",
    "Practitioner-led teaching with live projects and industry immersions instead of a lecture-and-exam format.",
    "Flexible entry: CAT is not compulsory. You can apply with MU BAAT, GMAT or GRE as well.",
    "A Gurugram campus close to consulting, tech and start-up employers, which helps with live projects and internships.",
    "A Young Leaders Cohort for freshers, which most premium programmes do not offer.",
    "Now a state private university, which settles the long-running question about the programme's recognition going forward.",
  ],
  cons: [
    "A high fee: about ₹29-30 lakh before hostel and living costs in Gurugram, more than many older IIMs.",
    "A young brand: the school was founded in 2020, so its alumni base and long-term career data are thin compared with schools that have decades of alumni.",
    "The 2026 press release gives the average, top-25% and highest CTC but no median, so the typical student's outcome is harder to judge.",
    "Outcomes are spread out: in 2025 the top 25% averaged about ₹54.8 LPA while the bottom 25% averaged about ₹22.8 LPA (as reported by Collegedunia).",
    "CTC figures include variable and non-cash components; in-hand pay in year one is lower than the headline number.",
  ],
  goodFit: [
    "Working professionals with 1-5 years of experience who want consulting, product, growth or start-up roles.",
    "Candidates who learn better through projects than through case-and-exam pedagogy.",
    "Aspirants without a strong CAT score who still want a well-placed, high-intensity programme.",
    "Students who can fund ₹30 lakh+ through savings, family support or a loan they can repay from a ₹25-35 LPA job.",
  ],
  notFit: [
    "Anyone with a CAT score that converts IIM A/B/C/L/K/I or an equivalent school; the brand, alumni base and fee-to-salary ratio are usually better there.",
    "Candidates who need a low-fee programme or a guaranteed government-recognised MBA tag for a PSU or government job.",
    "People who want a quiet, residential two-year campus experience.",
  ],
  sections: [
    {
      heading: "Masters' Union placements review",
      body: [
        "For the 2026 PGP TBM batch Masters' Union reported an average CTC of ₹33.24 LPA, a top-25% average of ₹58.34 LPA and a highest package of ₹2.21 crore, with 116 organisations recruiting over 70 drives. Recruiters named in the release include Swiggy, Zepto, Blinkit, Zomato, KPMG, EY, Alvarez & Marsal, Reckitt, Heineken, Hilti, Mahindra & Mahindra, NTT Data, Rippling, Sprinklr, Urban Company and Tata 1mg.",
        "The 2025 batch had reported a ₹33.39 LPA average with 4 offers above ₹1 crore. Averages are pulled up by a few very large offers, so look at the top-25% and, where the school publishes it, the median and bottom-quartile figures before deciding.",
      ],
    },
    {
      heading: "Masters' Union fees and ROI",
      body: [
        "At ₹29.38 lakh, the fee is about 0.9 times the 2026 average CTC. That looks reasonable on paper, but add about ₹2.5-4 lakh for a 16-month stay in Gurugram, and remember that a first-year CTC is gross and includes variable pay. A student who lands near the average can repay a full education loan in a few years, but not in the first year.",
        "Scholarships (merit-based up to 100%, need-based, Women in Leadership and entrepreneur scholarships) can bring the real cost down, so ask for your offer in writing before you compare schools.",
      ],
    },
    {
      heading: "Masters' Union vs IIMs: how to compare",
      body: [
        "Compare like for like: the fee you will actually pay after scholarship, the average and median CTC of the latest audited report, the share of the batch placed, and the size of the alumni base in the roles you want. Older IIMs (A, B, C, L, K, I) generally win on brand and fee-to-salary ratio; Masters' Union competes on pedagogy, flexibility of entry and a strong start-up and tech recruiter set.",
      ],
    },
    {
      heading: "Is Masters' Union fake or genuine?",
      body: [
        "Masters' Union is a genuine institution with a campus in DLF Cyber Park, Gurugram, founded in 2020. Earlier, the PGP was offered by Masters' Union itself rather than as an AICTE-approved PGDM or a university MBA, which is why many \"is Masters' Union fake\" searches exist. In September 2026 the Haryana Assembly passed the amendment that establishes Masters' Union University under the Haryana Private Universities Act, 2006. Ask the admissions team which credential your batch will receive.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is Masters' Union worth it?",
      a: "For working professionals who want consulting, product, growth or start-up roles and can afford about ₹30 lakh, yes: the 2026 batch reported an audited ₹33.24 LPA average CTC. If your CAT score converts an established IIM at a lower fee, that is usually the better value.",
    },
    {
      q: "What is the average package at Masters' Union?",
      a: "The 2026 PGP TBM batch reported an average CTC of ₹33.24 LPA, a top-25% average of ₹58.34 LPA and a highest package of ₹2.21 crore, audited by B2K Analytics. The 2025 batch reported ₹33.39 LPA.",
    },
    {
      q: "What is the Masters' Union PGP TBM fee?",
      a: "The programme fee for the 2027 intake is reported as ₹29.38 lakh for both the 16-month and 24-month tracks. Hostel is optional at about ₹20,000 a month plus GST. Confirm the final figure, including any admission fee and taxes, with the school.",
    },
    {
      q: "Is Masters' Union fake?",
      a: "No. Masters' Union is a real institution in Gurugram, founded in 2020, and the Haryana Assembly passed the bill to establish it as Masters' Union University in September 2026. The doubts came from its PGP earlier not being an AICTE-approved PGDM or a university MBA.",
    },
    {
      q: "Is CAT required for Masters' Union?",
      a: "No. You can apply with MU BAAT (Masters' Union's own online test), CAT, GMAT or GRE, followed by a personal interview.",
    },
    {
      q: "Is Masters' Union better than IIMs?",
      a: "Not on brand, alumni base or fee-to-salary ratio compared with the older IIMs. Masters' Union is a good alternative to newer IIMs and private B-schools for candidates who value project-based learning and Gurugram's employer network.",
    },
    {
      q: "Can freshers join Masters' Union?",
      a: "Yes, through the 24-month Young Leaders Cohort, which takes candidates with 0-12 months of work experience. The 16-month standard track needs more than a year of experience.",
    },
  ],
  sources: [
    { label: "Business Today: 2026 batch placement report (1 Dec 2026)", url: "https://www.businesstoday.in/jobs/story/masters-union-university-records-rs33-246-lpa-average-ctc-for-2026-batch-highest-package-reaches-rs2-21-crore-570522-2026-12-01" },
    { label: "Tribune: 2025 batch placement report", url: "https://www.tribuneindia.com/news/business/masters-union-b-school-records-inr-33-39-lpa-average-for-2025-batch-includes-30-international-placements-4-offers-above-inr-1-crore" },
    { label: "Collegedunia: PGP TBM 2027 Round 1 fee and dates", url: "https://collegedunia.com/news/masters-union-pgp-tbm-2027-round-1-application-deadline-september-27-alertid-184071" },
    { label: "Collegedunia: Masters' Union fees vs salary", url: "https://collegedunia.com/articles/c-60655-masters-union-fees-vs-salary" },
    { label: "Matchtocollege: PGP TBM 2027 Round 2 eligibility and process", url: "https://matchtocollege.com/news-and-updates/masters-union-pgp-tbm-2027-round-2-applications-open" },
    { label: "Inc42: Masters' Union gets university status (Sep 2026)", url: "https://inc42.com/buzz/masters-union-secures-university-status-from-haryana-govt/" },
    { label: "Masters' Union careers page", url: "https://mastersunion.org/careers" },
  ],
  reviewedOn: "2026-12-18",
  disclosure:
    "Edunext is an application partner of Masters' Union for some programmes. This review is written independently, uses only published figures, and lists both pros and cons.",
  editorial: true,
  indexable: true,
}

export const EDITORIAL_REVIEWS: Record<string, MbaReview> = Object.fromEntries(
  [MASTERS_UNION, ...PRIVATE_BSCHOOL_REVIEWS].map((r) => [r.slug, r])
)

// ─── Data-backed review for every other B-school ────────────────────────────

/** "INR 29.38 lakhs" / "₹ 22.27 Lakhs" / "33.39 LPA" / "1.28 crore" -> value in lakh. */
export function toLakh(v: string | undefined): number | null {
  if (!v) return null
  const s = v.replace(/,/g, "")
  // Prefer a number with a unit ("Duration: 2 years Total Fees: INR 20.03 Lakh" -> 20.03).
  for (const m of s.matchAll(/(\d+(?:\.\d+)?)\s*(crores?|cr\b|lakhs?|lacs?|lpa|l\b)/gi)) {
    const n = parseFloat(m[1])
    if (!isFinite(n) || n <= 0) continue
    return m[2].toLowerCase().startsWith("cr") ? n * 100 : n
  }
  // Plain rupee amounts such as "₹ 2245000"
  const plain = s.match(/\d{5,}/)
  return plain ? parseInt(plain[0], 10) / 100000 : null
}

/** Short display value: keeps clean strings, rewrites noisy ones ("Duration: 2 years Total Fees: INR 20.03 Lakh"). */
function money(v: string | undefined): string | undefined {
  if (!v) return v
  if (v.length <= 28 && !/:/.test(v)) return v
  const n = toLakh(v)
  if (n === null) return v
  return n >= 100 ? `₹${+(n / 100).toFixed(2)} crore` : `₹${+n.toFixed(2)} lakh`
}

export function buildMbaReview(input: MbaFacts): MbaReview {
  const f: MbaFacts = {
    ...input,
    fee: input.fee && { ...input.fee, value: money(input.fee.value)! },
    average: money(input.average),
    median: money(input.median),
    highest: money(input.highest),
  }
  const n = f.name
  const c = f.course
  const where = [f.city, f.state].filter(Boolean).join(", ")
  const fee = toLakh(f.fee?.value)
  const avg = toLakh(f.average)
  const med = toLakh(f.median)
  const high = toLakh(f.highest)
  const typical = med ?? avg
  const ratio = fee && typical ? fee / typical : null

  const pros: string[] = []
  const cons: string[] = []

  if (typical && typical >= 20) pros.push(`A strong ${med ? "median" : "average"} package of ${med ? f.median : f.average}${f.placementLabel ? ` (${f.placementLabel})` : ""}.`)
  else if (typical && typical >= 10) pros.push(`A respectable ${med ? "median" : "average"} package of ${med ? f.median : f.average}${f.placementLabel ? ` (${f.placementLabel})` : ""}.`)
  else if (typical) cons.push(`A modest ${med ? "median" : "average"} package of ${med ? f.median : f.average}; check the placement page for the share of the batch placed.`)

  if (ratio !== null) {
    if (ratio <= 1.2) pros.push(`Good value: the total fee is about ${ratio.toFixed(1)} times the ${med ? "median" : "average"} first-year package.`)
    else if (ratio > 2.5) cons.push(`Expensive for the outcomes: the total fee is about ${ratio.toFixed(1)} times the ${med ? "median" : "average"} first-year package.`)
  }
  if (f.recruiters.length >= 5) pros.push(`Named recruiters include ${f.recruiters.slice(0, 5).join(", ")}.`)
  if (f.exams.length >= 3) pros.push(`Accepts several exams (${f.exams.slice(0, 5).join(", ")}), so you are not tied to one test.`)
  if (f.scholarship && !/^no\b/i.test(f.scholarship)) pros.push(`Scholarships are available: ${f.scholarship}.`)
  if (/^iim-/.test(f.slug)) pros.push("The IIM brand, which carries weight with recruiters and for higher studies.")

  if (!avg && !med) cons.push(`${n} has not published average or median placement figures in the data we hold, which makes ROI hard to judge.`)
  else if (!med) cons.push("No median package is listed; averages can be pulled up by a few large offers.")
  if (high && typical && high / typical >= 4) cons.push(`The highest package (${f.highest}) is far above the typical outcome, so do not judge the school by it.`)
  if (!fee) cons.push("We could not find a clearly labelled total fee; confirm the full cost, including hostel, with the college.")

  let verdictLabel = "Our take"
  let verdict: string
  if (ratio !== null && ratio <= 1.2 && typical && typical >= 10) {
    verdictLabel = "Good value"
    verdict = `On the published numbers ${n} is good value: a total fee of ${f.fee!.value} against ${med ? `a median` : `an average`} package of ${med ? f.median : f.average}. Check the batch size and the share of students placed before you decide.`
  } else if (ratio !== null && ratio > 2.5) {
    verdictLabel = "Compare before you pay"
    verdict = `${n}'s fee of ${f.fee!.value} is high relative to its ${med ? "median" : "average"} package of ${med ? f.median : f.average}. It can still suit you for its location, specialisation or network, but compare it with schools that have a better fee-to-salary ratio.`
  } else if (ratio !== null) {
    verdictLabel = "Fair value"
    verdict = `${n} charges ${f.fee!.value} for its ${c}, and reports ${med ? `a median` : `an average`} package of ${med ? f.median : f.average}. That is a fair fee-to-salary ratio; the decision usually comes down to the specialisation, the recruiters you are targeting and your score.`
  } else {
    verdict = `${n}${where ? ` in ${where}` : ""} offers ${c}${f.exams.length ? ` through ${f.exams.slice(0, 3).join(", ")}` : ""}. ${fee ? `The total fee is ${f.fee!.value}, but placement figures are` : "Fee and placement figures are"} not complete in the data we hold, so ask the college for its latest audited placement report before deciding.`
  }

  const facts: ReviewFact[] = []
  if (f.fee) facts.push({ label: `Total fee (${f.fee.course})`, value: f.fee.value })
  if (f.average) facts.push({ label: `Average package${f.placementLabel ? ` (${f.placementLabel})` : ""}`, value: f.average })
  if (f.median) facts.push({ label: "Median package", value: f.median })
  if (f.highest) facts.push({ label: "Highest package", value: f.highest })
  if (ratio !== null) facts.push({ label: `Fee ÷ ${med ? "median" : "average"} package`, value: `${ratio.toFixed(1)}×` })
  if (f.exams.length) facts.push({ label: "Exams accepted", value: f.exams.join(", ") })
  if (where) facts.push({ label: "Location", value: where })

  const faqs: ReviewFaq[] = []
  faqs.push({ q: `Is ${n} worth it for ${c}?`, a: verdict })
  if (typical) faqs.push({ q: `Is ${n} good for placements?`, a: `${n} reported ${[f.average && `an average package of ${f.average}`, f.median && `a median of ${f.median}`, f.highest && `a highest package of ${f.highest}`].filter(Boolean).join(", ")}${f.placementLabel ? ` for ${f.placementLabel}` : ""}.${f.recruiters.length >= 3 ? ` Recruiters include ${f.recruiters.slice(0, 5).join(", ")}.` : ""}` })
  if (fee) faqs.push({ q: `Is ${n} expensive?`, a: `The total fee for ${f.fee!.course} is ${f.fee!.value}${ratio !== null ? `, about ${ratio.toFixed(1)} times the ${med ? "median" : "average"} first-year package` : ""}. Hostel and living costs are extra.` })
  faqs.push({ q: `What are the pros and cons of ${n}?`, a: [pros.length && `Pros: ${pros.slice(0, 3).join(" ")}`, cons.length && `Cons: ${cons.slice(0, 3).join(" ")}`].filter(Boolean).join(" ") || verdict })

  return {
    slug: f.slug,
    name: n,
    programme: f.fee?.course || c,
    title: `${n} Review 2026: ${c} Placements, Fees, ROI, Pros & Cons`,
    description: `${n} ${c} review: is it worth it?${f.fee ? ` Fee ${f.fee.value}.` : ""}${f.average ? ` Average package ${f.average}.` : ""} ROI, pros and cons, and who should apply in 2027.`.replace(/\s+/g, " "),
    h1: `${n} Review 2026: Is the ${c} Worth It?`,
    verdictLabel,
    verdict,
    facts,
    pros,
    cons,
    goodFit: [],
    notFit: [],
    sections: [],
    faqs,
    sources: [],
    reviewedOn: "",
    editorial: false,
    indexable: !!(fee || avg || med),
  }
}

export function getMbaReview(f: MbaFacts): MbaReview {
  return EDITORIAL_REVIEWS[f.slug] || buildMbaReview(f)
}
