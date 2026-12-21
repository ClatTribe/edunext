// Hand-written reviews for private B-schools (see lib/mbaReviews.ts for the rules).
// Every figure below comes from the source listed with it; re-check and bump
// `reviewedOn` when a new placement report or fee notice comes out.

import type { MbaReview, ReviewFaq, ReviewFact, ReviewSource } from "./mbaReviews"

interface Input {
  slug: string
  name: string
  /** Short name used in titles and FAQs, e.g. "XLRI". */
  short: string
  programme: string
  /** One-line facts for the meta description. */
  metaFacts: string
  verdictLabel: string
  verdict: string
  facts: ReviewFact[]
  pros: string[]
  cons: string[]
  goodFit: string[]
  notFit: string[]
  placements: string[]
  feesRoi: string[]
  extraSections?: { heading: string; body: string[] }[]
  /** Answers for the standard review questions; extra FAQs appended. */
  worthIt: string
  avgPackage: string
  fee: string
  exams: string
  extraFaqs?: ReviewFaq[]
  sources: ReviewSource[]
  reviewedOn: string
}

function curated(i: Input): MbaReview {
  const faqs: ReviewFaq[] = [
    { q: `Is ${i.short} worth it?`, a: i.worthIt },
    { q: `What is the average package at ${i.short}?`, a: i.avgPackage },
    { q: `What is the ${i.short} fee?`, a: i.fee },
    { q: `Which exams does ${i.short} accept?`, a: i.exams },
    ...(i.extraFaqs || []),
  ]
  return {
    slug: i.slug,
    name: i.name,
    programme: i.programme,
    title: `${i.short} Review 2026: Worth It? Placements, Fees & ROI`,
    description: `Honest ${i.name} review for 2027 aspirants: ${i.metaFacts} Pros, cons, ROI and who should apply.`,
    h1: `${i.name} Review 2026: Is It Worth It?`,
    verdictLabel: i.verdictLabel,
    verdict: i.verdict,
    facts: i.facts,
    pros: i.pros,
    cons: i.cons,
    goodFit: i.goodFit,
    notFit: i.notFit,
    sections: [
      { heading: `${i.short} placements review`, body: i.placements },
      { heading: `${i.short} fees and ROI`, body: i.feesRoi },
      ...(i.extraSections || []),
    ],
    faqs,
    sources: i.sources,
    reviewedOn: i.reviewedOn,
    editorial: true,
    indexable: true,
  }
}

const REVIEWED = "2026-12-18"

const ISB = curated({
  slug: "isb-hyderabad",
  name: "ISB Hyderabad",
  short: "ISB",
  programme: "Post Graduate Programme in Management (PGP), 1 year",
  metaFacts: "PGP fee about ₹40.5 lakh (2027-28), Class of 2026 average CTC ₹37.29 LPA, 1,117 offers.",
  verdictLabel: "Worth it for experienced candidates",
  verdict:
    "ISB is one of the best options in India for candidates with a few years of work experience who want a one-year programme and a big jump in pay. The Class of 2026 reported an average CTC of ₹37.29 LPA across 1,117 offers. The catch is cost: about ₹40.5 lakh for 2027-28 including GST and shared housing, before living expenses, which makes it the most expensive programme on this list. It pays off best for people whose pre-ISB salary is well below the class average.",
  facts: [
    { label: "Programme", value: "PGP, about 1 year, Hyderabad and Mohali campuses" },
    { label: "Fee (2027-28)", value: "₹40,46,520 with shared accommodation, ₹44,45,000 with studio (incl. GST); plus about ₹2.25 lakh other expenses" },
    { label: "Average CTC, Class of 2026", value: "₹37.29 LPA (up 11% on the previous year)" },
    { label: "Highest CTC, Class of 2026", value: "₹1.56 crore" },
    { label: "Offers, Class of 2026", value: "1,117, including 30 international offers" },
    { label: "Largest recruiter", value: "Accenture (100+ offers)" },
    { label: "Admission tests", value: "GMAT or GRE (check ISB's site for other accepted tests), plus application essays and interview" },
  ],
  pros: [
    "A one-year programme, so you lose only one year of salary instead of two.",
    "A strong average CTC of ₹37.29 LPA for the Class of 2026, with 1,117 offers.",
    "Top consulting, tech and BFSI recruiters: McKinsey, BCG, Bain, Amazon, Google, Barclays, Nomura and more.",
    "A large, senior alumni network and international accreditation that helps with roles abroad.",
  ],
  cons: [
    "The highest fee on this list: about ₹40.5 lakh including GST and shared housing, plus living costs.",
    "No median CTC in the press release, and over 100 offers came from one recruiter, so look at the role mix, not just the average.",
    "The PGP is a certificate programme, not a university MBA or an AICTE-approved PGDM; that rarely matters in private-sector jobs but can for some government roles.",
    "One year is intense: recruiting starts almost as soon as classes do.",
  ],
  goodFit: [
    "Professionals with 2-8 years of experience targeting consulting, product, strategy or finance roles.",
    "Candidates whose current salary is well below ₹35 LPA, so the jump justifies the fee.",
    "People who cannot afford to stay out of work for two years.",
  ],
  notFit: [
    "Freshers (look at ISB's Young Leaders route or a two-year programme).",
    "Candidates already earning close to the class average, where the salary jump is small.",
    "Anyone who needs a government-recognised MBA degree.",
  ],
  placements: [
    "The Class of 2026 received 1,117 offers with an average CTC of ₹37.29 LPA and a highest of ₹1.56 crore, with consulting, technology and BFSI the main hirers. Accenture alone made over 100 offers. International offers rose to 30 from 26.",
    "ISB's own release says the average CTC rose 156% over the class's pre-ISB pay. Your own jump depends heavily on your starting salary and target function.",
  ],
  feesRoi: [
    "For 2027-28 the total payable is ₹40,46,520 with shared accommodation (₹44,45,000 with a studio), including GST, plus about ₹2.25 lakh of other expenses. That is about 1.1 times the Class of 2026 average CTC, a fair ratio for a one-year programme because you give up only one year of salary.",
  ],
  worthIt:
    "Yes, for candidates with a few years of experience whose salary is well below the ₹37.29 LPA class average. The fee of about ₹40.5 lakh is high, but it is a one-year programme.",
  avgPackage: "The ISB Class of 2026 reported an average CTC of ₹37.29 LPA, a highest of ₹1.56 crore and 1,117 offers.",
  fee: "The PGP fee for 2027-28 is ₹40,46,520 with shared accommodation or ₹44,45,000 with a studio, including GST, plus about ₹2.25 lakh of other expenses.",
  exams: "ISB admits PGP candidates on GMAT or GRE scores, application essays and an interview. Check ISB's admissions page for the current list of accepted tests.",
  extraFaqs: [
    { q: "Is ISB PGP a degree?", a: "No. ISB's PGP is a certificate programme, not a university MBA or an AICTE-approved PGDM. It is well recognised by private-sector employers." },
  ],
  sources: [
    { label: "ISB: PGP fee structure 2027-28 (PDF)", url: "https://prodcd.isb.edu/media/0k1epmko/pgp-fee-structure-for-2027-28.pdf" },
    { label: "Business Today: ISB placements 2026 (6 Apr 2026)", url: "https://www.businesstoday.in/education/story/isb-placements-2026-consulting-tech-lead-hiring-highest-offer-at-rs-156-crore-524314-2026-04-06" },
  ],
  reviewedOn: REVIEWED,
})

const XLRI = curated({
  slug: "xlri-jamshedpur",
  name: "XLRI Jamshedpur",
  short: "XLRI",
  programme: "PGDM (Business Management) and PGDM (HRM)",
  metaFacts: "2024-26 average ₹31.40 LPA, median ₹29 LPA, 145 recruiters; fee about ₹30.6 lakh (2027-29).",
  verdictLabel: "Worth it",
  verdict:
    "XLRI is worth it for most candidates who convert it, especially for HR, where it is the best-known school in India. The 2024-26 batch reported an average of ₹31.40 LPA and a median of ₹29 LPA, so the typical student does close to the average. The fee of about ₹30.6 lakh for 2027-29 is roughly one year's median salary. The main trade-off is Jamshedpur's location, and published figures combine the Jamshedpur and Delhi-NCR campuses.",
  facts: [
    { label: "Programmes", value: "PGDM (BM) and PGDM (HRM), 2 years; campuses in Jamshedpur and Delhi-NCR" },
    { label: "Fee (2027-29)", value: "About ₹30.6 lakh (about ₹15.3 lakh a year, per the 2027 prospectus as reported)" },
    { label: "Average CTC, 2024-26", value: "₹31.40 LPA (both campuses)" },
    { label: "Median CTC, 2024-26", value: "₹29 LPA" },
    { label: "Highest CTC, 2024-26", value: "₹1.1 crore (international); ₹59 LPA domestic" },
    { label: "Offers and recruiters", value: "576 domestic + 2 international offers from 145 recruiters" },
    { label: "Admission tests", value: "XAT (GMAT for some categories)" },
  ],
  pros: [
    "Published median of ₹29 LPA, close to the ₹31.40 LPA average, so outcomes are not driven by a few outliers.",
    "India's strongest HR programme and a long-established BM programme with a large alumni base.",
    "Recruiters include Accenture Strategy, BCG, Deloitte, EY Parthenon, Amazon, Flipkart and Google.",
    "Fee-to-median ratio of about 1.05, in line with top B-schools.",
  ],
  cons: [
    "About ₹30.6 lakh is more than several IIMs charge.",
    "Placement figures are reported for Jamshedpur and Delhi-NCR together and for BM and HRM together, so campus-wise outcomes are not visible.",
    "Jamshedpur is a small industrial city with fewer on-site internship and networking options than Mumbai, Delhi or Bengaluru.",
  ],
  goodFit: [
    "Anyone who wants an HR career: XLRI's HRM is the first choice for most HR recruiters.",
    "BM candidates who convert XLRI but not IIM A/B/C.",
  ],
  notFit: [
    "Candidates who would rather pay less at an older IIM with a similar median.",
    "People who strongly prefer a metro campus (consider the Delhi-NCR campus, but ask for its own numbers).",
  ],
  placements: [
    "The 2024-26 batch received 576 domestic and 2 international offers from 145 recruiters across both campuses. The average was ₹31.40 LPA and the median ₹29 LPA. The highest was ₹1.1 crore (international); the highest domestic offer was ₹59 LPA. Consulting, BFSI and sales and marketing were the top domains.",
  ],
  feesRoi: [
    "At about ₹30.6 lakh for 2027-29, the fee is around 1.05 times the median CTC. Hostel and mess may be extra, so ask for the full cost of attendance. With a median close to ₹29 LPA, most students can repay an education loan within a few years.",
  ],
  worthIt:
    "Yes for most candidates: the 2024-26 median was ₹29 LPA against a fee of about ₹30.6 lakh, and XLRI is the top choice for HR. Compare it with an older IIM if you convert one at a lower fee.",
  avgPackage: "XLRI's 2024-26 batch reported an average CTC of ₹31.40 LPA and a median of ₹29 LPA (Jamshedpur and Delhi-NCR together).",
  fee: "The total fee for PGDM (BM) or PGDM (HRM) for 2027-29 is about ₹30.6 lakh (about ₹15.3 lakh a year), as reported from the 2027 prospectus. Confirm hostel and mess charges with XLRI.",
  exams: "XLRI shortlists PGDM (BM) and PGDM (HRM) candidates on XAT. GMAT is accepted for some categories.",
  sources: [
    { label: "Careers360: XLRI placement 2026 (10 Feb 2026)", url: "https://news.careers360.com/xlri-placement-2026-over-576-domestic-2-international-offers-highest-package-stood-at-rs-11-crore-pgdm-bm-hrm-recruitment" },
    { label: "CrackVerbal: XLRI PGDM fees 2027-29", url: "https://www.crackverbal.com/xlri-pgdm-guide/" },
  ],
  reviewedOn: REVIEWED,
})

const SPJIMR = curated({
  slug: "spjimr",
  name: "SPJIMR Mumbai",
  short: "SPJIMR",
  programme: "PGDM and PGDM (Business Management)",
  metaFacts: "Class of 2026 average ₹33.75 LPA, median ₹32.85 LPA, 100% placed; fee ₹24.86 lakh (2027-29).",
  verdictLabel: "Excellent value",
  verdict:
    "SPJIMR is one of the best-value private B-schools in India. The Class of 2026 was 100% placed with an average of ₹33.75 LPA and a median of ₹32.85 LPA, against a fee of about ₹24.86 lakh that includes basic hostel. That fee is well under one year's median salary. Admission is profile-heavy, so a high score alone does not guarantee a call.",
  facts: [
    { label: "Programmes", value: "PGDM and PGDM (BM), 2 years, Andheri, Mumbai" },
    { label: "Fee (2027-29)", value: "₹24.86 lakh including tuition and basic hostel" },
    { label: "Average CTC, Class of 2026", value: "₹33.75 LPA" },
    { label: "Median CTC, Class of 2026", value: "₹32.85 LPA" },
    { label: "Top 25% average", value: "₹43.75 LPA" },
    { label: "Highest CTC", value: "₹75 LPA" },
    { label: "Batch and recruiters", value: "356 students, 100% placed; 80 companies, 31 new; 46% of the batch got PPOs" },
    { label: "Admission tests", value: "CAT, XAT or GMAT, plus profile-based shortlisting and interview" },
  ],
  pros: [
    "Fee-to-median ratio of about 0.76, one of the best among top B-schools.",
    "Median (₹32.85 LPA) almost equals the average, and 94% of offers were at or above ₹25 LPA.",
    "Strong consulting (40% of offers) and FMCG placements with recruiters such as BCG, McKinsey, Kearney, HUL, P&G and ITC.",
    "A Mumbai campus close to finance, FMCG and consulting employers.",
  ],
  cons: [
    "Profile-based selection makes calls harder to predict than score-based schools.",
    "Mumbai living costs are high beyond the basic hostel.",
    "The highest package (₹75 LPA) is lower than some peers, so it suits steady outcomes more than outlier offers.",
  ],
  goodFit: [
    "Candidates targeting consulting, FMCG marketing or finance in Mumbai.",
    "Anyone comparing a newer IIM with SPJIMR: SPJIMR usually wins on median CTC.",
  ],
  notFit: [
    "Candidates with a thin profile relying only on a high percentile.",
  ],
  placements: [
    "All 356 students of the PGDM and PGDM (BM) Class of 2026 were placed. The average was ₹33.75 LPA, the median ₹32.85 LPA, the top-25% average ₹43.75 LPA and the highest ₹75 LPA. 80 companies took part, 31 of them new, and 46% of the batch converted PPOs. Consulting made 40% of all offers.",
  ],
  feesRoi: [
    "The 2027-29 fee of ₹24.86 lakh covers tuition and basic hostel. Against a ₹32.85 LPA median, the fee is about 0.76 times one year's typical salary, which is excellent for a top-10 school.",
  ],
  worthIt:
    "Yes. The Class of 2026 had a median of ₹32.85 LPA against a fee of about ₹24.86 lakh, with 100% placement.",
  avgPackage: "SPJIMR's Class of 2026 reported an average CTC of ₹33.75 LPA, a median of ₹32.85 LPA and a highest of ₹75 LPA.",
  fee: "The PGDM fee for 2027-29 is about ₹24.86 lakh, covering tuition and basic hostel accommodation. Confirm the final figure on SPJIMR's admission page.",
  exams: "SPJIMR accepts CAT, XAT or GMAT scores, and shortlists on the overall profile before interviews.",
  sources: [
    { label: "Tribune: SPJIMR Class of 2026 final placements", url: "https://www.tribuneindia.com/news/business/spjimr-announces-100-final-placements-for-the-pgdm-and-pgdm-bm-class-of-2026" },
    { label: "Careers360: SPJIMR fees 2027", url: "https://www.careers360.com/mba/articles/spjimr-fees-2027" },
  ],
  reviewedOn: REVIEWED,
})

const MDI = curated({
  slug: "mdi-gurgaon",
  name: "MDI Gurgaon",
  short: "MDI Gurgaon",
  programme: "PGDM, PGDM-HRM and PGDM-IB",
  metaFacts: "PGDM 2024-26 average ₹29.5 LPA, median ₹29 LPA; fee ₹26.55 lakh incl. hostel and mess (2027-29).",
  verdictLabel: "Worth it",
  verdict:
    "MDI Gurgaon is good value for its flagship PGDM: the 2024-26 batch had an average of ₹29.5 LPA and a median of ₹29 LPA, against a 2027-29 fee of ₹26.55 lakh that already includes boarding and lodging. The HRM and IB programmes pay less (medians of ₹23 LPA and ₹25 LPA), so check the programme, not just the school.",
  facts: [
    { label: "Fee (PGDM 2027-29)", value: "₹26,55,310, including tuition, boarding and lodging" },
    { label: "PGDM 2024-26", value: "313 students; average ₹29.5 LPA, median ₹29.0 LPA" },
    { label: "PGDM-HRM 2024-26", value: "124 students; average ₹24.8 LPA, median ₹23.0 LPA" },
    { label: "PGDM-IB 2024-26", value: "118 students; average ₹26.3 LPA, median ₹25.0 LPA" },
    { label: "Highest CTC", value: "₹97.5 LPA (overall)" },
    { label: "Companies", value: "157 in the final process" },
    { label: "Admission tests", value: "CAT (GMAT for some seats)" },
  ],
  pros: [
    "Median published for every programme, and the PGDM median equals the average almost exactly.",
    "The fee includes boarding and lodging, so there are few hidden costs.",
    "Gurugram location close to consulting, BFSI and tech employers in Delhi-NCR.",
    "Recruiters include Accenture, BCG, McKinsey, Goldman Sachs, JPMorgan Chase, Amazon and Microsoft.",
  ],
  cons: [
    "PGDM-HRM and PGDM-IB outcomes are clearly lower than the flagship PGDM.",
    "The report does not name an auditor.",
  ],
  goodFit: [
    "CAT takers with a call for the flagship PGDM who want Delhi-NCR placements.",
  ],
  notFit: [
    "Candidates choosing MDI's HRM or IB only for the brand: compare with XLRI HRM or IIFT first.",
  ],
  placements: [
    "In 2024-26, the PGDM batch of 313 reported an average of ₹29.5 LPA and a median of ₹29.0 LPA; PGDM-HRM (124) averaged ₹24.8 LPA with a ₹23.0 LPA median; PGDM-IB (118) averaged ₹26.3 LPA with a ₹25.0 LPA median. 157 companies took part, and the highest offer was ₹97.5 LPA.",
  ],
  feesRoi: [
    "The 2027-29 PGDM fee is ₹26,55,310 including boarding and lodging, about 0.9 times the PGDM median. That is a strong ratio, especially since hostel and mess are already included.",
  ],
  worthIt:
    "Yes for the flagship PGDM: the 2024-26 median was ₹29 LPA against an all-inclusive fee of about ₹26.55 lakh. HRM and IB outcomes are lower.",
  avgPackage: "MDI Gurgaon's PGDM 2024-26 batch reported an average of ₹29.5 LPA and a median of ₹29.0 LPA. PGDM-HRM averaged ₹24.8 LPA and PGDM-IB ₹26.3 LPA.",
  fee: "The PGDM fee for 2027-29 is ₹26,55,310 (₹13,48,905 in year one and ₹13,06,405 in year two), including tuition, boarding and lodging.",
  exams: "MDI Gurgaon admits PGDM students mainly through CAT, with GMAT accepted for some seats.",
  sources: [
    { label: "MDI Gurgaon: 2026 final placement report (PDF)", url: "https://mdi.ac.in/resources/admin_uploads/placements/2026_Placement_20260609145535.pdf" },
    { label: "Matchtocollege: MDI PGDM 2027-29 fee structure", url: "https://matchtocollege.com/news-and-updates/mdi-gurgaon-pgdm-2027-29-fee-structure-released" },
  ],
  reviewedOn: REVIEWED,
})

const NMIMS = curated({
  slug: "nmims-mumbai",
  name: "NMIMS Mumbai",
  short: "NMIMS Mumbai",
  programme: "MBA (Core) and MBA (HR), School of Business Management",
  metaFacts: "MBA Core 2026 average ₹24.6 LPA, highest ₹41.28 LPA, 190 recruiters; fee about ₹27 lakh.",
  verdictLabel: "Fair value",
  verdict:
    "NMIMS Mumbai is a solid choice for candidates who want a Mumbai MBA through NMAT, but its numbers trail the top private schools. MBA Core reported an average of ₹24.6 LPA in 2026 against a fee of about ₹27 lakh, and NMIMS does not publish a programme-level median. Choose it over schools with weaker outcomes, but compare carefully with SPJIMR, MDI or SIBM if you have calls there.",
  facts: [
    { label: "Fee", value: "About ₹27 lakh for MBA Core (₹13.5 lakh a year); about ₹25.5 lakh for MBA HR (expected figures)" },
    { label: "MBA Core, 2026", value: "Average ₹24.6 LPA; highest ₹41.28 LPA; 190 recruiters (69 new)" },
    { label: "MBA HR, 2026", value: "Average ₹19.08 LPA; highest ₹31.16 LPA; 37 recruiters" },
    { label: "Institute-wide median (NIRF)", value: "₹20 lakh in 2024-25" },
    { label: "Admission tests", value: "NMAT" },
  ],
  pros: [
    "A Mumbai campus and a large recruiter base (190 companies for MBA Core).",
    "A university MBA degree (NMIMS is a deemed university).",
    "NMAT can be taken more than once, which gives you more chances than a single CAT attempt.",
  ],
  cons: [
    "A fee of about ₹27 lakh is about 1.1 times the MBA Core average, weaker than SPJIMR or MDI.",
    "No programme-level median is published; the institute-wide NIRF median was ₹20 lakh in 2024-25.",
    "The highest package (₹41.28 LPA) is low for a school at this fee level.",
    "Large batches mean more competition for the best roles.",
  ],
  goodFit: [
    "NMAT takers who want Mumbai and a university MBA degree.",
  ],
  notFit: [
    "Candidates with calls from SPJIMR, MDI or older IIMs, which report better medians.",
  ],
  placements: [
    "For 2026, MBA Core reported an average of ₹24.6 LPA and a highest of ₹41.28 LPA with 190 recruiters, 69 of them new. MBA HR reported an average of ₹19.08 LPA and a highest of ₹31.16 LPA with 37 recruiters. Recruiters named include Google, Microsoft, Deloitte, PwC, EY and Flipkart.",
  ],
  feesRoi: [
    "MBA Core costs about ₹27 lakh (₹13.5 lakh a year), about 1.1 times its average CTC. That is acceptable but not outstanding. Without a published median, assume the typical outcome is somewhat below the average.",
  ],
  worthIt:
    "It is fair value for NMAT takers who want a Mumbai MBA: MBA Core averaged ₹24.6 LPA in 2026 against a fee of about ₹27 lakh. Schools such as SPJIMR and MDI report better outcomes at similar fees.",
  avgPackage: "NMIMS Mumbai MBA Core reported an average CTC of ₹24.6 LPA and a highest of ₹41.28 LPA in 2026. MBA HR averaged ₹19.08 LPA.",
  fee: "MBA Core costs about ₹13.5 lakh a year (about ₹27 lakh in total) and MBA HR about ₹12.75 lakh a year, as reported. Check the official NMIMS fee notice for the final figure.",
  exams: "NMIMS Mumbai admits MBA students through NMAT, followed by its own selection rounds.",
  sources: [
    { label: "Careers360: NMIMS placement report 2026", url: "https://www.careers360.com/mba/articles/nmims-placement-report-2026" },
    { label: "NMIMS SBM: Finals 2025-26 (PDF)", url: "https://sbm.nmims.edu/docs/2026/Finals-SBM-NMIMS-Mumbai-2025-26.pdf" },
    { label: "Careers360: NMIMS MBA fees", url: "https://www.careers360.com/mba/articles/nmims-mba-fees" },
  ],
  reviewedOn: REVIEWED,
})

const SIBM = curated({
  slug: "sibm-pune",
  name: "SIBM Pune",
  short: "SIBM Pune",
  programme: "MBA, Symbiosis International (Deemed University)",
  metaFacts: "2026 average ₹28.18 LPA, median ₹27 LPA, highest ₹74.84 LPA, 132 PPOs.",
  verdictLabel: "Worth it",
  verdict:
    "SIBM Pune is the strongest SNAP school and good value. The 2026 placements reported an average of ₹28.18 LPA and a median of ₹27 LPA, with a top-25% average of ₹33.84 LPA. The academic fee is about ₹25-26 lakh, and hostel and mess are extra, so the full cost is higher than the headline. It awards a university MBA degree.",
  facts: [
    { label: "Fee", value: "About ₹24.9-26.2 lakh academic fee (latest batches); hostel and mess extra" },
    { label: "Average CTC, 2026", value: "₹28.18 LPA" },
    { label: "Median CTC, 2026", value: "₹27 LPA" },
    { label: "Top 10% / 25% / 50% average", value: "₹39.76 / ₹33.84 / ₹29.83 LPA" },
    { label: "Highest CTC", value: "₹74.84 LPA" },
    { label: "Recruiters", value: "110+ (60 returning, 52 new); 132 PPOs" },
    { label: "Admission tests", value: "SNAP, then group exercise and interview" },
  ],
  pros: [
    "Median of ₹27 LPA, close to the average, so typical outcomes are strong.",
    "A university MBA degree from Symbiosis International (Deemed University).",
    "132 PPOs, a sign that summer internships convert well.",
    "Pune's living costs are lower than Mumbai's.",
  ],
  cons: [
    "SNAP only: a good CAT score does not help here.",
    "Hostel and mess are not in the academic fee, so the real cost is a few lakh higher.",
  ],
  goodFit: [
    "Strong SNAP scorers targeting marketing, consulting or BFSI roles.",
  ],
  notFit: [
    "Candidates who did not take SNAP or who want a Mumbai or Delhi-NCR base.",
  ],
  placements: [
    "SIBM Pune's 2026 placements reported an average of ₹28.18 LPA, a median of ₹27 LPA and a highest of ₹74.84 LPA, with top-10%, top-25% and top-50% averages of ₹39.76, ₹33.84 and ₹29.83 LPA. More than 110 recruiters took part (52 new, including Apple India, SAP Labs, HCLTech, Wipro Consulting and Alvarez & Marsal), and there were 132 PPOs.",
  ],
  feesRoi: [
    "The academic fee is about ₹25-26 lakh depending on the batch, about 0.95 times the median CTC before hostel and mess. Adding those still leaves a good ratio for a school of this level.",
  ],
  worthIt:
    "Yes for SNAP takers: the 2026 median was ₹27 LPA against an academic fee of about ₹25-26 lakh, and it awards a university MBA degree.",
  avgPackage: "SIBM Pune's 2026 placements reported an average CTC of ₹28.18 LPA, a median of ₹27 LPA and a highest of ₹74.84 LPA.",
  fee: "The academic fee is about ₹24.9-26.2 lakh for recent batches, paid in instalments; hostel and mess are charged separately. Check SIBM's fee notice for your batch.",
  exams: "SIBM Pune admits MBA students only through SNAP, followed by its own group exercise and personal interview.",
  sources: [
    { label: "iQuanta: SIBM Pune MBA placement 2026", url: "https://www.iquanta.in/blog/sibm-pune-mba-placement-2026/" },
    { label: "Careers360: private MBA college fees 2026", url: "https://www.careers360.com/mba/articles/mba-fees-private-colleges-india-2026" },
  ],
  reviewedOn: REVIEWED,
})

const IMT = curated({
  slug: "imt-ghaziabad",
  name: "IMT Ghaziabad",
  short: "IMT Ghaziabad",
  programme: "PGDM (Full Time, Marketing, Financial Management, BFS)",
  metaFacts: "2024-26 average ₹18.9 LPA, median ₹17.6 LPA, highest ₹35 LPA; fee ₹23 lakh (2026-28).",
  verdictLabel: "Compare before you pay",
  verdict:
    "IMT Ghaziabad is a well-known Delhi-NCR B-school with a large recruiter base, but its fee-to-salary ratio is only fair. The 2024-26 batch reported a median of ₹17.6 LPA against a 2026-28 fee of ₹23 lakh, before accommodation and food. It suits candidates who want Delhi-NCR and do not convert higher-ranked schools; compare it with IMI Delhi, newer IIMs and state options with lower fees.",
  facts: [
    { label: "Fee (2026-28)", value: "₹23 lakh (₹13 lakh year 1, ₹10 lakh year 2); accommodation and food extra" },
    { label: "Average CTC, 2024-26", value: "₹18.9 LPA (interim report)" },
    { label: "Median CTC, 2024-26", value: "₹17.6 LPA" },
    { label: "Highest CTC", value: "₹35 LPA (Marketing)" },
    { label: "Recruiters", value: "110+, about 25 new" },
    { label: "Admission tests", value: "CAT, XAT or GMAT" },
  ],
  pros: [
    "Median published by specialisation, and specialisation medians are close together (₹16.1-18.0 LPA).",
    "A large recruiter base, including AB InBev, Accenture, Adani, Adobe, Amazon and Bank of America.",
    "Delhi-NCR location.",
  ],
  cons: [
    "The fee is about 1.3 times the median CTC, and accommodation is extra.",
    "The highest package (₹35 LPA) is modest, and the published figures come from an interim report.",
  ],
  goodFit: [
    "Candidates who want Delhi-NCR and have no call from a higher-ranked school.",
  ],
  notFit: [
    "Anyone with a newer-IIM or MDI call, which usually offers a better fee-to-salary ratio.",
  ],
  placements: [
    "The 2024-26 interim report shows an average of ₹18.9 LPA, a median of ₹17.6 LPA and a highest of ₹35 LPA, with 110+ recruiters. By specialisation, medians were Marketing ₹17.2 LPA, Finance ₹18.0 LPA, HR ₹17.5 LPA and Operations ₹16.1 LPA.",
  ],
  feesRoi: [
    "The 2026-28 fee of ₹23 lakh covers tuition, admission fees and alumni membership, but not accommodation or food. That is about 1.3 times the median CTC, a fair but not strong ratio.",
  ],
  worthIt:
    "It can be, if you want Delhi-NCR and lack a higher-ranked call. The 2024-26 median was ₹17.6 LPA against a ₹23 lakh fee, so compare it with cheaper options.",
  avgPackage: "IMT Ghaziabad's 2024-26 interim placement report shows an average CTC of ₹18.9 LPA, a median of ₹17.6 LPA and a highest of ₹35 LPA.",
  fee: "The PGDM fee for 2026-28 is ₹23 lakh (₹13 lakh in year one and ₹10 lakh in year two). Accommodation and food are charged separately.",
  exams: "IMT Ghaziabad accepts CAT, XAT and GMAT scores for its PGDM programmes.",
  sources: [
    { label: "Cracku: IMT Ghaziabad final placements 2026", url: "https://cracku.in/imt-ghaziabad-final-placements-2026/" },
    { label: "Cracku: IMT Ghaziabad fees 2026", url: "https://cracku.in/imt-ghaziabad-mba-fees-2026" },
  ],
  reviewedOn: REVIEWED,
})

const IMI = curated({
  slug: "imi-delhi",
  name: "IMI Delhi",
  short: "IMI Delhi",
  programme: "PGDM, PGDM (HRM) and PGDM (B&FS)",
  metaFacts: "PGDM 2024-26 average about ₹18 LPA, top-25% ₹24.66 LPA; fee ₹23.54 lakh plus hostel (2026-28).",
  verdictLabel: "Compare before you pay",
  verdict:
    "IMI Delhi has a central Delhi campus and a respected name, but its ROI is middling. The PGDM 2024-26 batch reported an average of about ₹18 LPA, while the 2026-28 academic fee is ₹23.54 lakh with hostel and mess adding about ₹3-4 lakh a year. It is a reasonable choice if you want Delhi and do not convert a higher-ranked school.",
  facts: [
    { label: "Fee (2026-28)", value: "₹23,54,000 academic fee (self-sponsored); hostel and mess extra" },
    { label: "Average CTC, PGDM 2024-26", value: "About ₹18 LPA (reported as ₹17.91-18.08 LPA)" },
    { label: "Top 10% / 25% average", value: "₹28.97 / ₹24.66 LPA" },
    { label: "Highest CTC", value: "₹68.66 LPA" },
    { label: "Admission tests", value: "CAT, XAT or GMAT" },
  ],
  pros: [
    "A central New Delhi campus with easy access to NCR employers.",
    "Top-quartile students average ₹24.66 LPA.",
    "One fee across PGDM, HRM and B&FS.",
  ],
  cons: [
    "The academic fee is about 1.3 times the average CTC, and hostel and mess add about ₹3-4 lakh a year.",
    "No median in the published highlights.",
    "Reported averages differ slightly between sources (₹17.91 vs ₹18.08 LPA).",
  ],
  goodFit: [
    "Candidates who want a Delhi campus and have IMI as their best call.",
  ],
  notFit: [
    "Anyone with MDI, a newer IIM or SPJIMR calls.",
  ],
  placements: [
    "For PGDM 2024-26, IMI Delhi reported an average of about ₹18 LPA, a top-10% average of ₹28.97 LPA, a top-25% average of ₹24.66 LPA and a highest of ₹68.66 LPA.",
  ],
  feesRoi: [
    "The 2026-28 academic fee is ₹23,54,000 for self-sponsored students, paid in six instalments. Hostel and mess are separate (for 2026-27, mess is ₹1,06,400 and hostel ₹1,98,000-2,83,500 a year). The academic fee alone is about 1.3 times the average CTC.",
  ],
  worthIt:
    "It is a reasonable but not outstanding choice: the PGDM 2024-26 average was about ₹18 LPA against a ₹23.54 lakh academic fee plus hostel.",
  avgPackage: "IMI Delhi's PGDM 2024-26 batch reported an average CTC of about ₹18 LPA, a top-25% average of ₹24.66 LPA and a highest of ₹68.66 LPA.",
  fee: "The 2026-28 academic fee is ₹23,54,000 for self-sponsored students. Hostel and mess are charged separately, about ₹3-4 lakh a year.",
  exams: "IMI Delhi accepts CAT, XAT and GMAT scores for its PGDM programmes.",
  sources: [
    { label: "Matchtocollege: IMI Delhi PGDM 2024-26 placements", url: "https://matchtocollege.com/news-and-updates/imi-delhi-pgdm-2024-26-placements-report" },
    { label: "Findmycollege: IMI Delhi 2024-26 placement report", url: "https://articles.findmycollege.com/news/imi-delhi-pgdm-2024-26-final-placement-report-released-average-package-inr-17-91-lpa/" },
    { label: "Collegedunia: IMI Delhi fees 2026-28", url: "https://collegedunia.com/news/imi-delhi-releases-mba-fees-2026-28-alertid-139005" },
  ],
  reviewedOn: REVIEWED,
})

const TAPMI = curated({
  slug: "tapmi-manipal",
  name: "TAPMI Manipal",
  short: "TAPMI",
  programme: "MBA (TAPMI is a constituent unit of MAHE)",
  metaFacts: "MBA 2026 average ₹14.35 LPA, 100% placed; tuition ₹9.75 lakh a year (2026-28).",
  verdictLabel: "Fair value",
  verdict:
    "TAPMI is a steady, well-run school with 100% placement for students who sat for placements, but its pay is modest. The 2026 MBA batch reported an average of ₹14.35 LPA, while tuition alone is ₹19.5 lakh for 2026-28. It works for candidates who value a calm residential campus and a MAHE-linked MBA, less so for anyone chasing high salaries.",
  facts: [
    { label: "Fee (2026-28)", value: "Tuition ₹9.75 lakh a year (about ₹19.5 lakh for two years); hostel extra" },
    { label: "Average CTC, MBA 2026", value: "₹14.35 LPA" },
    { label: "Highest CTC", value: "₹32.02 LPA" },
    { label: "Batch", value: "353 students; 341 sat for placements and all were placed" },
    { label: "Companies", value: "88" },
    { label: "Admission tests", value: "CAT, XAT, GMAT or NMAT (check TAPMI's admission notice)" },
  ],
  pros: [
    "100% placement for students who opted in.",
    "Part of Manipal Academy of Higher Education (MAHE), an Institution of Eminence.",
    "Lower living costs in Manipal than in a metro.",
  ],
  cons: [
    "Tuition of about ₹19.5 lakh is about 1.4 times the ₹14.35 LPA average.",
    "The highest package (₹32.02 LPA) and average are modest.",
    "No median published, and Manipal is far from big corporate hubs.",
  ],
  goodFit: [
    "Candidates who want a residential campus and BFSI, sales or general-management roles.",
  ],
  notFit: [
    "Anyone targeting top consulting or high-paying finance roles.",
  ],
  placements: [
    "Of 353 MBA students in 2026, 12 opted out and all 341 others were placed. The average was ₹14.35 LPA and the highest ₹32.02 LPA, with 88 companies including ICICI Bank, Accenture, Citi, Deloitte, HDFC Bank, JPMorgan Chase and Kotak Mahindra Bank.",
  ],
  feesRoi: [
    "Tuition is ₹9,75,000 a year for 2026-28, about ₹19.5 lakh in total before hostel. That is about 1.4 times the average CTC, a weaker ratio than higher-ranked schools.",
  ],
  worthIt:
    "It is fair value for candidates who want a calm campus and steady placements: the 2026 average was ₹14.35 LPA against tuition of about ₹19.5 lakh.",
  avgPackage: "TAPMI's 2026 MBA batch reported an average CTC of ₹14.35 LPA and a highest of ₹32.02 LPA, with all 341 participating students placed.",
  fee: "Tuition for the 2026-28 MBA is ₹9,75,000 a year (about ₹19.5 lakh in total). Hostel and other charges are extra.",
  exams: "TAPMI accepts national management tests such as CAT, XAT, GMAT and NMAT. Check the latest admission notice for the current list.",
  sources: [
    { label: "Careers360: TAPMI MBA placement report 2026", url: "https://www.careers360.com/mba/articles/tapmi-mba-placement-report-2026" },
    { label: "TAPMI: Prospectus 2026-28 (PDF)", url: "https://www.tapmi.edu.in/wp-content/uploads/2026/03/TAPMI-Prospectus-2026-28.pdf" },
  ],
  reviewedOn: REVIEWED,
})

const BIMTECH = curated({
  slug: "bimtech",
  name: "BIMTECH Greater Noida",
  short: "BIMTECH",
  programme: "PGDM (Core, International Business, Insurance, Retail)",
  metaFacts: "2024-26 highest ₹22 LPA, top-10% average ₹17.35 LPA, 175+ recruiters; fee about ₹14 lakh.",
  verdictLabel: "Ask for the full report",
  verdict:
    "BIMTECH has a large recruiter base and a lower fee than most schools on this list, but it has not published an overall average or median for 2024-26, only a top-10% average of ₹17.35 LPA and a highest of ₹22 LPA. That suggests the typical package is well below ₹17 LPA. Ask for the full placement report before you pay, and compare it with schools that publish medians.",
  facts: [
    { label: "Fee", value: "About ₹14 lakh for PGDM (all four specialisations, as listed by Careers360)" },
    { label: "Top 10% average, 2024-26", value: "₹17.35 LPA" },
    { label: "Highest CTC, 2024-26", value: "₹22 LPA" },
    { label: "Recruiters", value: "175+ organisations" },
    { label: "Average / median", value: "Not published in the 2024-26 highlights" },
    { label: "Admission tests", value: "CAT, XAT, GMAT, CMAT or MAT" },
  ],
  pros: [
    "A lower fee (about ₹14 lakh) than most well-known private B-schools.",
    "175+ recruiters, with BFSI the largest sector.",
    "Niche specialisations in insurance and retail.",
  ],
  cons: [
    "No overall average or median published for 2024-26.",
    "The highest package of ₹22 LPA and the top-10% average of ₹17.35 LPA imply modest typical outcomes.",
  ],
  goodFit: [
    "Candidates set on insurance, retail or sales roles who want a lower fee.",
  ],
  notFit: [
    "Anyone with calls from schools that publish higher medians.",
  ],
  placements: [
    "For the 2024-26 PGDM batches, BIMTECH reported a highest CTC of ₹22 LPA and a top-10% average of ₹17.35 LPA, with more than 175 organisations taking part. BFSI was the largest sector, followed by consulting and technology. No overall average or median was given.",
  ],
  feesRoi: [
    "At about ₹14 lakh the fee is lower than at most schools on this list. Without a published median it is hard to judge ROI; ask the admissions team for the median and the share of the batch placed.",
  ],
  worthIt:
    "Only after you see the full placement report. BIMTECH's fee is lower (about ₹14 lakh), but it published only a top-10% average of ₹17.35 LPA and a highest of ₹22 LPA for 2024-26.",
  avgPackage: "BIMTECH has not published an overall average for 2024-26. The top-10% average was ₹17.35 LPA and the highest ₹22 LPA.",
  fee: "The PGDM fee is about ₹14 lakh for all four specialisations, as listed by Careers360. Confirm the fee for your batch with BIMTECH.",
  exams: "BIMTECH accepts CAT, XAT, GMAT, CMAT and MAT scores for its PGDM programmes.",
  sources: [
    { label: "Matchtocollege: BIMTECH placements 2024-26", url: "https://matchtocollege.com/news-and-updates/bimtech-mba-placement-report-2024-26-highest-ctc-22-lpa" },
    { label: "Careers360: BIMTECH fees", url: "https://www.careers360.com/colleges/birla-institute-of-management-technology-greater-noida/fees" },
  ],
  reviewedOn: REVIEWED,
})

export const PRIVATE_BSCHOOL_REVIEWS: MbaReview[] = [ISB, XLRI, SPJIMR, MDI, NMIMS, SIBM, IMT, IMI, TAPMI, BIMTECH]
