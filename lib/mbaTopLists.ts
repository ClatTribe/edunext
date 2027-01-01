// Hand-checked "best MBA colleges" lists for the city and India MBA pages
// (/best-colleges/mba-colleges-in-<city> and /best-colleges/mba-colleges).
//
// These pages target "best / top / top 10 MBA colleges in <city>" searches. The
// programmatic list below each one comes from seo_pages and is ordered by whatever
// ranking data each microsite holds, which puts small colleges above IIMs and
// misses schools such as FMS Delhi or JBIMS. This file fixes the top of each page.
//
// How the order is decided (shown on the page, keep it true):
//  1. Schools ranked in NIRF 2025 Management (the latest official list: NIRF 2026
//     had not been released as of Dec 2026) keep their NIRF order.
//  2. Schools that do not take part in NIRF (FMS Delhi, JBIMS, ISB...) are slotted
//     in next to ranked schools with a similar previous-cycle CAT cutoff
//     (lib/catCutoffs.ts, the same data as the CAT college predictor).
//  3. Schools that are neither NIRF-ranked nor in the cutoff data (mostly SNAP /
//     NMAT / state-CET schools) come after them, in our editorial order.
// Fees and placement figures are not stored here: they are read from each
// college's own EduNext page at render time, so they stay in one place.
//
// Sources: NIRF India Rankings 2025, Management (nirfindia.org, released 4 Sep 2025);
// CAT cutoffs: lib/catCutoffs.ts. Checked 21 Dec 2026. Update after NIRF 2026.

import { CAT_CUTOFFS } from "./catCutoffs"

export const NIRF_YEAR = 2025
export const NIRF_SOURCE_URL = "https://www.nirfindia.org/Rankings/2025/ManagementRanking.html"
export const LISTS_CHECKED_ON = "21 December 2026"
export const MBA_YEAR = 2027

export interface TopMbaEntry {
  name: string
  /** college_microsites slug; the row links only if the microsite exists. */
  slug?: string
  /** Locality shown under the name (e.g. "Gurugram" on the Delhi NCR list). */
  place: string
  /** NIRF 2025 Management rank; omitted = not in the NIRF 2025 top 100. */
  nirf?: number
  /** Note shown instead of a NIRF rank, e.g. "Does not take part in NIRF". */
  nirfNote?: string
  /** Main entrance exams for the flagship MBA/PGDM. */
  exams: string
  /** Exact `name` in CAT_CUTOFFS, when we hold a previous-cycle CAT cutoff. */
  cutoffKey?: string
  /** Government / IIM / IIT / private: one short label. */
  kind: string
  /** One factual line on why it is on the list. */
  note: string
}

export interface TopMbaList {
  /** seo_pages slug this list belongs to. */
  pageSlug: string
  /** Name used in titles: "Delhi", "Mumbai", "India". */
  place: string
  /** Wider area named in the copy, e.g. "Delhi NCR". */
  area: string
  entries: TopMbaEntry[]
  /** City-specific paragraphs (facts only, no invented numbers). */
  about: string[]
  /** Extra city FAQs (question, answer). */
  faqs?: { q: string; a: string }[]
  /** Other seo_pages slugs that should point their canonical here. */
  aliases?: string[]
}

const NOT_NIRF = "Does not take part in NIRF"

export function catCutoffFor(e: TopMbaEntry): number | null {
  if (!e.cutoffKey) return null
  return CAT_CUTOFFS.find((c) => c.name === e.cutoffKey)?.cutoff ?? null
}

// ─── Lists ────────────────────────────────────────────────────────────────────

const INDIA: TopMbaList = {
  pageSlug: "mba-colleges",
  aliases: ["mba-colleges-in-india"],
  place: "India",
  area: "India",
  entries: [
    { name: "IIM Ahmedabad", slug: "iim-ahmedabad", place: "Ahmedabad", nirf: 1, exams: "CAT", cutoffKey: "IIM Ahmedabad (IIMA)", kind: "IIM", note: "No. 1 in NIRF Management every year since 2016." },
    { name: "IIM Bangalore", slug: "iim-bangalore", place: "Bengaluru", nirf: 2, exams: "CAT", cutoffKey: "IIM Bangalore (IIMB)", kind: "IIM", note: "Ranked 2nd; one of the three oldest IIMs." },
    { name: "IIM Kozhikode", slug: "iim-kozhikode", place: "Kozhikode", nirf: 3, exams: "CAT", cutoffKey: "IIM Kozhikode (IIMK)", kind: "IIM", note: "Ranked 3rd, ahead of IIM Calcutta and IIM Lucknow in 2025." },
    { name: "DMS, IIT Delhi", slug: "dms-iit-delhi", place: "New Delhi", nirf: 4, exams: "CAT", cutoffKey: "Department of Management Studies, IIT Delhi", kind: "IIT", note: "Highest-ranked IIT business school; lower fee than the older IIMs." },
    { name: "IIM Lucknow", slug: "iim-lucknow", place: "Lucknow", nirf: 5, exams: "CAT", cutoffKey: "IIM Lucknow (IIML)", kind: "IIM", note: "Ranked 5th; one of the A-B-C-L group of older IIMs." },
    { name: "IIM Mumbai", slug: "iim-mumbai", place: "Mumbai", nirf: 6, exams: "CAT", cutoffKey: "IIM Mumbai", kind: "IIM", note: "Formerly NITIE; became an IIM in 2023 and ranked 6th in 2025." },
    { name: "IIM Calcutta", slug: "iim-calcutta", place: "Kolkata", nirf: 7, exams: "CAT", cutoffKey: "IIM Calcutta (IIMC)", kind: "IIM", note: "India's first IIM (1961); known for finance placements." },
    { name: "IIM Indore", slug: "iim-indore", place: "Indore", nirf: 8, exams: "CAT", cutoffKey: "IIM Indore (IIMI)", kind: "IIM", note: "Ranked 8th; also runs the 5-year IPM after Class 12." },
    { name: "MDI Gurgaon", slug: "mdi-gurgaon", place: "Gurugram", nirf: 9, exams: "CAT, GMAT", cutoffKey: "Management Development Institute (MDI), Gurgaon", kind: "Private (autonomous)", note: "Highest-ranked non-IIM, non-IIT B-school in NIRF 2025." },
    { name: "XLRI Jamshedpur", slug: "xlri-jamshedpur", place: "Jamshedpur", nirf: 10, exams: "XAT, GMAT", kind: "Private", note: "Ranked 10th; its HRM programme is widely seen as India's best." },
    { name: "SIBM Pune", slug: "sibm-pune", place: "Pune", nirf: 11, exams: "SNAP", kind: "Private (deemed university)", note: "Highest-ranked Symbiosis school; admission through SNAP." },
    { name: "VGSOM, IIT Kharagpur", slug: "vgsom", place: "Kharagpur", nirf: 12, exams: "CAT", cutoffKey: "Vinod Gupta School of Management (VGSoM), IIT Kharagpur", kind: "IIT", note: "India's first IIT business school (1993)." },
    { name: "DoMS, IIT Madras", slug: "doms-iit-madras", place: "Chennai", nirf: 13, exams: "CAT", cutoffKey: "Department of Management Studies, IIT Madras", kind: "IIT", note: "Small batch; CAT cutoff around 98.7 percentile in our data." },
    { name: "SJMSOM, IIT Bombay", slug: "sjmsom", place: "Mumbai", nirf: 14, exams: "CAT", cutoffKey: "Shailesh J Mehta School of Management (SJMSoM), IIT Bombay", kind: "IIT", note: "IIT Bombay's MBA, on the Powai campus." },
    { name: "IIM Raipur", slug: "iim-raipur", place: "Raipur", nirf: 15, exams: "CAT", cutoffKey: "IIM Raipur", kind: "IIM", note: "Highest-ranked of the 2010-11 IIMs." },
    { name: "IIM Tiruchirappalli", slug: "iim-trichy", place: "Tiruchirappalli", nirf: 16, exams: "CAT", cutoffKey: "IIM Tiruchirappalli (IIM Trichy)", kind: "IIM", note: "Ranked 16th in NIRF 2025." },
    { name: "IIFT Delhi", slug: "iift-delhi", place: "New Delhi", nirf: 17, exams: "CAT", cutoffKey: "Indian Institute Of Foreign Trade (IIFT)", kind: "Government", note: "MBA (International Business); admits through CAT since 2024." },
    { name: "IIM Ranchi", slug: "iim-ranchi", place: "Ranchi", nirf: 18, exams: "CAT", cutoffKey: "IIM Ranchi", kind: "IIM", note: "Ranked 18th in NIRF 2025." },
    { name: "IIM Rohtak", slug: "iim-rohtak", place: "Rohtak", nirf: 19, exams: "CAT", cutoffKey: "IIM Rohtak", kind: "IIM", note: "Ranked 19th; closest IIM to Delhi NCR." },
    { name: "SPJIMR Mumbai", slug: "spjimr", place: "Mumbai", nirf: 20, exams: "CAT, GMAT, GRE", cutoffKey: "SP Jain Institute of Management & Research (SPJIMR), Mumbai", kind: "Private", note: "Profile-based shortlisting, not only the CAT score." },
    { name: "IIM Udaipur", slug: "iim-udaipur", place: "Udaipur", nirf: 21, exams: "CAT", cutoffKey: "IIM Udaipur", kind: "IIM", note: "Ranked 21st in NIRF 2025." },
    { name: "DoMS, IIT Roorkee", slug: "doms-iit-roorkee", place: "Roorkee", nirf: 22, exams: "CAT", cutoffKey: "Department of Management Studies, IIT Roorkee", kind: "IIT", note: "Ranked 22nd in NIRF 2025." },
    { name: "IIM Kashipur", slug: "iim-kashipur", place: "Kashipur", nirf: 23, exams: "CAT", cutoffKey: "IIM Kashipur", kind: "IIM", note: "Ranked 23rd in NIRF 2025." },
    { name: "NMIMS Mumbai", slug: "nmims-mumbai", place: "Mumbai", nirf: 24, exams: "NMAT", kind: "Private (deemed university)", note: "Highest-ranked school that admits through NMAT." },
    { name: "IIM Nagpur", slug: "iim-nagpur", place: "Nagpur", nirf: 25, exams: "CAT", kind: "IIM", note: "Ranked 25th in NIRF 2025." },
  ],
  about: [
    "This list follows the NIRF 2025 Management ranking, the Ministry of Education's official ranking and the latest one available: NIRF 2026 had not been released as of December 2026. Eleven of the top 25 are IIMs and five are IIT business schools.",
    "Some of India's most selective B-schools are not in NIRF at all because they do not submit data. FMS Delhi and JBIMS Mumbai (both need about 99 percentile in CAT), ISB Hyderabad and the Department of Business Economics at Delhi University are the main ones. Their places on the city lists are based on CAT cutoffs instead.",
  ],
  faqs: [
    { q: "Which are the top 10 MBA colleges in India?", a: "In NIRF 2025 Management the top 10 are IIM Ahmedabad, IIM Bangalore, IIM Kozhikode, IIT Delhi (DMS), IIM Lucknow, IIM Mumbai, IIM Calcutta, IIM Indore, MDI Gurgaon and XLRI Jamshedpur." },
    { q: "Which is the No. 1 MBA college in India?", a: "IIM Ahmedabad. It has been ranked first in the NIRF Management ranking every year since the ranking started in 2016, with a score of 83.29 in 2025." },
    { q: "Are FMS Delhi and JBIMS in the NIRF ranking?", a: "No. Neither takes part in NIRF, so they have no NIRF rank. Both are government-funded and have CAT cutoffs of around 99 percentile with fees far below the IIMs, which is why aspirants treat them as top-10 options anyway." },
    { q: "Is NIRF 2026 out for MBA colleges?", a: "Not as of December 2026. The release was delayed, so NIRF 2025 (published in September 2025) is still the latest official ranking. We will update this page when NIRF 2026 is published." },
  ],
}

const DELHI: TopMbaList = {
  pageSlug: "mba-colleges-in-delhi",
  place: "Delhi",
  area: "Delhi NCR",
  entries: [
    { name: "FMS Delhi", slug: "fms-delhi", place: "North Campus, Delhi", nirfNote: NOT_NIRF, exams: "CAT", cutoffKey: "Faculty of Management Studies (FMS), New Delhi", kind: "Government (University of Delhi)", note: "About 99 percentile in CAT at a fraction of IIM fees; Delhi's most selective MBA." },
    { name: "DMS, IIT Delhi", slug: "dms-iit-delhi", place: "Hauz Khas, New Delhi", nirf: 4, exams: "CAT", cutoffKey: "Department of Management Studies, IIT Delhi", kind: "IIT", note: "No. 4 in India in NIRF 2025, the highest-ranked B-school in Delhi." },
    { name: "MDI Gurgaon", slug: "mdi-gurgaon", place: "Gurugram", nirf: 9, exams: "CAT, GMAT", cutoffKey: "Management Development Institute (MDI), Gurgaon", kind: "Private (autonomous)", note: "No. 9 in India; the top-ranked B-school in Gurugram." },
    { name: "IIFT Delhi", slug: "iift-delhi", place: "Qutab Institutional Area, New Delhi", nirf: 17, exams: "CAT", cutoffKey: "Indian Institute Of Foreign Trade (IIFT)", kind: "Government", note: "MBA in International Business; admits through CAT since 2024." },
    { name: "Department of Business Economics, DU", slug: "department-of-business-economics-delhi-university", place: "South Campus, Delhi", nirfNote: NOT_NIRF, exams: "CAT", cutoffKey: "Department of Finance and Business Economics, DU", kind: "Government (University of Delhi)", note: "MBA (Business Economics) with a CAT cutoff of about 95 percentile and a low fee." },
    { name: "Jamia Millia Islamia", slug: "jamia-millia-islamia-university", place: "Jamia Nagar, New Delhi", nirf: 28, exams: "Check JMI's admission notice", kind: "Government (central university)", note: "No. 28 in India; the highest-ranked central university in Delhi for management." },
    { name: "IMT Ghaziabad", slug: "imt-ghaziabad", place: "Ghaziabad", nirf: 30, exams: "CAT, XAT, GMAT", cutoffKey: "Institute of Management Technology (IMT), Ghaziabad", kind: "Private", note: "No. 30 in India; one of NCR's oldest private B-schools." },
    { name: "IMI Delhi", slug: "imi-delhi", place: "Qutab Institutional Area, New Delhi", nirf: 40, exams: "CAT, XAT, GMAT", cutoffKey: "International Management Institute (IMI), Delhi", kind: "Private", note: "No. 40 in India; PGDM with a CAT cutoff around 91 percentile." },
    { name: "Jaipuria Institute of Management, Noida", slug: "jaipuria-institute-of-management-noida", place: "Noida", nirf: 41, exams: "CAT, XAT, CMAT, MAT", kind: "Private", note: "No. 41 in India; the highest-ranked B-school in Noida." },
    { name: "FORE School of Management", slug: "fsm-delhi", place: "Qutab Institutional Area, New Delhi", nirf: 59, exams: "CAT, XAT, GMAT", cutoffKey: "FORE School of Management (FSM), Delhi", kind: "Private", note: "No. 59 in India; CAT cutoff around 85 percentile." },
    { name: "LBSIM Delhi", slug: "lbsim-delhi", place: "Dwarka, New Delhi", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, GMAT", cutoffKey: "Lal Bahadur Shastri Institute of Management (LBSIM), New Delhi", kind: "Private", note: "PGDM with a CAT cutoff around 80 percentile." },
    { name: "BIMTECH", slug: "bimtech", place: "Greater Noida", nirf: 61, exams: "CAT, XAT, CMAT, MAT, GMAT", cutoffKey: "Birla Institute of Management Technology, Greater Noida", kind: "Private", note: "No. 61 in India; known for its insurance and retail PGDMs." },
    { name: "USMS, GGSIPU", slug: "ggsipu", place: "Dwarka, New Delhi", nirf: 76, exams: "CAT (IPU counselling)", kind: "Government (state university)", note: "Indraprastha University's own MBA; No. 76 in India." },
  ],
  about: [
    "Delhi NCR has more top-100 NIRF business schools than any other region: DMS IIT Delhi, MDI Gurgaon, IIFT, Jamia Millia Islamia, IMT Ghaziabad, IMI Delhi, Jaipuria Noida, FORE, BIMTECH and GGSIPU are all ranked in NIRF 2025. FMS Delhi, the most selective of all, is missing only because it does not take part in NIRF.",
    "The big decision in Delhi is government versus private. FMS, DMS IIT Delhi, IIFT and the Department of Business Economics all need 95+ percentile in CAT but cost much less than private PGDMs. With a CAT score in the 80-92 range, IMI, IMT, FORE and LBSIM are the realistic options.",
  ],
  faqs: [
    { q: "Which is the best MBA college in Delhi?", a: "FMS Delhi and DMS IIT Delhi. DMS is the highest NIRF-ranked (No. 4 in India in 2025); FMS does not take part in NIRF but has the higher CAT cutoff (about 99 percentile) and a much lower fee." },
    { q: "Which MBA colleges in Delhi accept a CAT score below 90 percentile?", a: "From our previous-cycle cutoff data: FORE School of Management (about 85), LBSIM (about 80) and BIMTECH in Greater Noida (about 76). Cutoffs change every year, so use the CAT college predictor for your own score." },
    { q: "Is MDI Gurgaon counted as a Delhi MBA college?", a: "MDI is in Gurugram, Haryana, part of Delhi NCR. We include NCR schools (Gurugram, Noida, Greater Noida, Ghaziabad) on this list and show each school's locality." },
  ],
}

const MUMBAI: TopMbaList = {
  pageSlug: "mba-colleges-in-mumbai",
  place: "Mumbai",
  area: "Mumbai",
  entries: [
    { name: "JBIMS Mumbai", slug: "jbims-mumbai", place: "Churchgate", nirfNote: NOT_NIRF, exams: "CAT, MAH-CET", cutoffKey: "Jamnalal Bajaj Institute of Management Studies (JBIMS), Maharashtra", kind: "Government (University of Mumbai)", note: "About 99 percentile in CAT; Mumbai's most selective and lowest-fee top MBA." },
    { name: "IIM Mumbai", slug: "iim-mumbai", place: "Powai", nirf: 6, exams: "CAT", cutoffKey: "IIM Mumbai", kind: "IIM", note: "No. 6 in India; the former NITIE, an IIM since 2023." },
    { name: "SJMSOM, IIT Bombay", slug: "sjmsom", place: "Powai", nirf: 14, exams: "CAT", cutoffKey: "Shailesh J Mehta School of Management (SJMSoM), IIT Bombay", kind: "IIT", note: "No. 14 in India; CAT cutoff around 98 percentile." },
    { name: "SPJIMR", slug: "spjimr", place: "Andheri West", nirf: 20, exams: "CAT, GMAT, GRE", cutoffKey: "SP Jain Institute of Management & Research (SPJIMR), Mumbai", kind: "Private", note: "No. 20 in India; shortlists on profile as well as score." },
    { name: "NMIMS Mumbai", slug: "nmims-mumbai", place: "Vile Parle West", nirf: 24, exams: "NMAT", kind: "Private (deemed university)", note: "No. 24 in India; the top school that admits through NMAT." },
    { name: "SDA Bocconi Asia Center", slug: "sda-bocconi-asia-center-mumbai", place: "Mumbai", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, GMAT", cutoffKey: "SDA Bocconi Asia Center, Mumbai", kind: "Private", note: "Indian campus of Italy's SDA Bocconi; CAT cutoff around 85 percentile." },
    { name: "K J Somaiya Institute of Management", slug: "kj-somaiya", place: "Vidyavihar", nirf: 65, exams: "CAT, XAT, CMAT, GMAT, MAH-CET", cutoffKey: "K J Somaiya Institute of Management Studies and Research, Mumbai", kind: "Private", note: "No. 65 in India; CAT cutoff around 85 percentile." },
    { name: "Jio Institute", slug: "jio-institute-navi-mumbai", place: "Navi Mumbai", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, GMAT, GRE", cutoffKey: "Jio Institute, Mumbai", kind: "Private", note: "Newer school (2022) with a one-year PGP; CAT cutoff around 84 percentile." },
    { name: "BITSoM", slug: "bitsom", place: "Mumbai", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, GMAT, GRE", cutoffKey: "BITSoM, Mumbai", kind: "Private", note: "BITS Pilani's business school (2021); CAT cutoff around 79 percentile." },
    { name: "Welingkar Institute of Management", slug: "welingkar-mumbai-fees-admission-2026-courses-cutoff-ranking-placement", place: "Matunga", nirf: 75, exams: "CAT, XAT, CMAT, GMAT, MAH-CET", cutoffKey: "Welingkar Institute of Management, Mumbai/Bengaluru", kind: "Private", note: "No. 75 in India; CAT cutoff around 75 percentile." },
  ],
  about: [
    "Mumbai has four NIRF top-25 business schools: IIM Mumbai (6), SJMSOM IIT Bombay (14), SPJIMR (20) and NMIMS (24). JBIMS, the city's most selective MBA, does not take part in NIRF.",
    "Maharashtra residents can also reach JBIMS, Somaiya and Welingkar through MAH-MBA-CET and the state CAP rounds, which is a separate route from CAT. NMIMS admits only through NMAT.",
  ],
  faqs: [
    { q: "Which is the best MBA college in Mumbai?", a: "JBIMS and IIM Mumbai. IIM Mumbai is the highest NIRF-ranked (No. 6 in India in 2025); JBIMS does not take part in NIRF but needs about 99 percentile in CAT and charges far less." },
    { q: "Which Mumbai MBA colleges accept MAH-CET?", a: "JBIMS, K J Somaiya and Welingkar all fill seats through MAH-MBA-CET and the Maharashtra CAP process, alongside CAT and other national exams." },
  ],
}

const PUNE: TopMbaList = {
  pageSlug: "mba-colleges-in-pune",
  place: "Pune",
  area: "Pune",
  entries: [
    { name: "SIBM Pune", slug: "sibm-pune", place: "Lavale", nirf: 11, exams: "SNAP", kind: "Private (deemed university)", note: "No. 11 in India in NIRF 2025 and the only Pune B-school in the top 50." },
    { name: "SCMHRD", slug: "scmhrd", place: "Hinjewadi", nirfNote: "Not ranked separately in NIRF", exams: "SNAP", kind: "Private (deemed university)", note: "Symbiosis' second-most selective MBA; strong in HR and analytics." },
    { name: "SIIB Pune", slug: "siib-pune", place: "Hinjewadi", nirfNote: "Not ranked separately in NIRF", exams: "SNAP", kind: "Private (deemed university)", note: "Symbiosis' international business school." },
    { name: "PUMBA (Savitribai Phule Pune University)", slug: "pumba", place: "Ganeshkhind", nirfNote: "Not in the NIRF 2025 top 100", exams: "MAH-CET, CAT (CAP rounds)", kind: "Government (state university)", note: "Pune University's own MBA department; very low fee." },
    { name: "MIT World Peace University", place: "Kothrud", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, CMAT, MAT, MAH-CET", cutoffKey: "MIT World Peace University, Pune", kind: "Private university", note: "CAT cutoff around 75 percentile in our data." },
    { name: "IMDR Pune", slug: "imdr-pune", place: "Deccan Gymkhana", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, CMAT, MAT, ATMA", kind: "Private", note: "One of Pune's oldest PGDM institutes (1974)." },
    { name: "Balaji Institute of Modern Management", slug: "balaji-institute-of-modern-management-pune", place: "Tathawade", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, CMAT, MAT, ATMA, MAH-CET", kind: "Private", note: "Part of Sri Balaji University." },
  ],
  about: [
    "Pune is a SNAP city. SIBM Pune is ranked 11th in India in NIRF 2025, and SCMHRD and SIIB, which also admit through SNAP, are the next choices for most aspirants. NIRF ranks Symbiosis' MBA through SIBM Pune only, so the other Symbiosis schools have no separate NIRF rank.",
    "Below SIBM Pune the order on this list is our editorial judgement of selectivity, because none of these schools is in the NIRF 2025 top 100. For a low fee, PUMBA (Savitribai Phule Pune University's department) admits through MAH-MBA-CET.",
  ],
  faqs: [
    { q: "Which is the best MBA college in Pune?", a: "SIBM Pune. It is ranked 11th in India in NIRF 2025 Management, the only Pune B-school in the top 50." },
    { q: "Which exam do I need for MBA colleges in Pune?", a: "SNAP for the Symbiosis schools (SIBM, SCMHRD, SIIB and others), MAH-MBA-CET for Pune University (PUMBA) and most private colleges through the state CAP rounds, and CAT, XAT, CMAT or MAT for private PGDM institutes such as IMDR and MIT-WPU." },
  ],
}

const BANGALORE: TopMbaList = {
  pageSlug: "mba-colleges-in-bangalore",
  place: "Bangalore",
  area: "Bengaluru",
  entries: [
    { name: "IIM Bangalore", slug: "iim-bangalore", place: "Bannerghatta Road", nirf: 2, exams: "CAT", cutoffKey: "IIM Bangalore (IIMB)", kind: "IIM", note: "No. 2 in India in NIRF 2025." },
    { name: "SIBM Bengaluru", slug: "sibm-bangalore", place: "Electronic City", nirfNote: "Not ranked separately in NIRF", exams: "SNAP", kind: "Private (deemed university)", note: "Symbiosis' Bengaluru MBA campus." },
    { name: "JAGSoM (formerly IFIM)", slug: "jagsom-bangalore", place: "Electronic City", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, CMAT, MAT, GMAT", cutoffKey: "Jagdish Sheth School of Management - IFIM Business School", kind: "Private", note: "CAT cutoff around 74 percentile in our data." },
    { name: "Christ University", slug: "christ-university-bangalore", place: "Hosur Road", nirf: 57, exams: "CAT, XAT, CMAT, GMAT, MAT", cutoffKey: "Christ University, Bengaluru", kind: "Private (deemed university)", note: "No. 57 in India in NIRF 2025." },
    { name: "XIME Bangalore", slug: "xime-bangalore", place: "Electronic City", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, CMAT, GMAT", cutoffKey: "XIME, Bengaluru", kind: "Private", note: "Xavier Institute of Management & Entrepreneurship; CAT cutoff around 73 percentile." },
    { name: "Alliance University", slug: "alliance-university-bangalore", place: "Anekal", nirf: 71, exams: "CAT, XAT, CMAT, GMAT, MAT", cutoffKey: "Alliance University, Bengaluru", kind: "Private university", note: "No. 71 in India in NIRF 2025." },
    { name: "Jain University (CMS Business School)", slug: "cms-business-school-jain-university-bangalore", place: "Bengaluru", nirf: 73, exams: "CAT, XAT, CMAT, MAT, KMAT", kind: "Private (deemed university)", note: "Jain University is No. 73 in India in NIRF 2025." },
    { name: "NMIMS Bengaluru", slug: "nmims-bangalore", place: "Bengaluru", nirfNote: "Ranked with NMIMS Mumbai", exams: "NMAT", kind: "Private (deemed university)", note: "NMIMS' Bengaluru campus; admission through NMAT." },
  ],
  about: [
    "IIM Bangalore (No. 2 in India) is far ahead of every other Bengaluru B-school. After it, Christ, Alliance and Jain are the city schools in the NIRF 2025 top 100; SIBM Bengaluru, JAGSoM and XIME are not ranked separately but are common choices for SNAP and CAT takers.",
    "Karnataka's own entrance exams, KMAT and PGCET, are accepted by many private colleges in the city, so check each school's admission page if you have not taken CAT.",
  ],
  faqs: [
    { q: "Which is the best MBA college in Bangalore?", a: "IIM Bangalore, ranked 2nd in India in NIRF 2025 Management." },
    { q: "Which Bangalore MBA colleges accept a CAT score of 70-75 percentile?", a: "From our previous-cycle cutoff data, JAGSoM (about 74), Christ University (about 74) and XIME (about 73). Use the CAT college predictor to check against your own score." },
  ],
}

const HYDERABAD: TopMbaList = {
  pageSlug: "mba-colleges-in-hyderabad",
  place: "Hyderabad",
  area: "Hyderabad",
  entries: [
    { name: "ISB Hyderabad", slug: "isb-hyderabad", place: "Gachibowli", nirfNote: NOT_NIRF, exams: "GMAT, GRE (PGP); CAT accepted for PGP YL", cutoffKey: "ISB (PGP-YL), Hyderabad", kind: "Private", note: "One-year PGP for candidates with work experience." },
    { name: "IBS Hyderabad (ICFAI)", slug: "ibs-hyderabad", place: "Shankarpalli", nirf: 46, exams: "IBSAT, CAT, GMAT", cutoffKey: "ICFAI Business Schools (IBS), Hyderabad", kind: "Private (deemed university)", note: "ICFAI Foundation for Higher Education is No. 46 in India in NIRF 2025." },
    { name: "IMT Hyderabad", slug: "imt-hyderabad", place: "Shamshabad", nirf: 72, exams: "CAT, XAT, GMAT, CMAT", kind: "Private", note: "No. 72 in India in NIRF 2025." },
    { name: "SIBM Hyderabad", slug: "sibm-hyderabad", place: "Hyderabad", nirfNote: "Not ranked separately in NIRF", exams: "SNAP", kind: "Private (deemed university)", note: "Symbiosis' Hyderabad MBA campus." },
    { name: "Mahindra University", slug: "mahindra-university", place: "Bahadurpally", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, GMAT, CMAT", cutoffKey: "Mahindra University, Hyderabad", kind: "Private university", note: "CAT cutoff around 75 percentile in our data." },
    { name: "NMIMS Hyderabad", slug: "nmims-hyderabad", place: "Jadcherla", nirfNote: "Ranked with NMIMS Mumbai", exams: "NMAT", kind: "Private (deemed university)", note: "NMIMS' Hyderabad campus." },
    { name: "Osmania University (Dept. of Business Management)", slug: "osmania-university-department-of-business-management-hyderabad", place: "Osmania University campus", nirfNote: "Not in the NIRF 2025 top 100", exams: "TS ICET", kind: "Government (state university)", note: "Telangana's oldest university MBA; very low fee." },
  ],
  about: [
    "ISB is Hyderabad's best-known business school, but it is a one-year programme for people with work experience and it does not take part in NIRF. For a two-year MBA straight after graduation, IBS Hyderabad (ICFAI, No. 46 in NIRF 2025) and IMT Hyderabad (No. 72) are the city's ranked options.",
    "Telangana's state exam TS ICET is the route into Osmania University and most other state colleges.",
  ],
}

const CHENNAI: TopMbaList = {
  pageSlug: "mba-colleges-in-chennai",
  place: "Chennai",
  area: "Chennai",
  entries: [
    { name: "DoMS, IIT Madras", slug: "doms-iit-madras", place: "Guindy", nirf: 13, exams: "CAT", cutoffKey: "Department of Management Studies, IIT Madras", kind: "IIT", note: "No. 13 in India; CAT cutoff around 98.7 percentile in our data." },
    { name: "Great Lakes Institute of Management", slug: "glim-chennai", place: "Manamai (ECR)", nirf: 37, exams: "CAT, XAT, GMAT, CMAT", cutoffKey: "Great Lakes Institute of Management, Chennai/Gurgaon", kind: "Private", note: "No. 37 in India in NIRF 2025." },
    { name: "LIBA", slug: "liba", place: "Nungambakkam", nirf: 55, exams: "CAT, XAT, GMAT, CMAT, MAT", cutoffKey: "Loyola Institute of Business Administration (LIBA), Chennai", kind: "Private", note: "No. 55 in India; Jesuit-run, on the Loyola College campus." },
    { name: "SRM Institute of Science and Technology", slug: "school-of-management-srm-ist-kanchipuram", place: "Kattankulathur", nirf: 56, exams: "SRMJEEM, CAT, MAT", kind: "Private (deemed university)", note: "No. 56 in India in NIRF 2025." },
    { name: "Anna University (DoMS)", slug: "department-of-management-studies-anna-university-chennai", place: "Guindy", nirf: 88, exams: "TANCET", kind: "Government (state university)", note: "No. 88 in India; admission through TANCET at a low fee." },
  ],
  about: [
    "Chennai has five NIRF 2025 top-100 management schools. DoMS IIT Madras (No. 13) is the most selective; Great Lakes and LIBA are the city's best-known private PGDMs.",
    "Tamil Nadu's TANCET is the route into Anna University and most state colleges. IFMR GSB (Krea University) is often listed with Chennai but its campus is at Sri City in Andhra Pradesh.",
  ],
}

const KOLKATA: TopMbaList = {
  pageSlug: "mba-colleges-in-kolkata",
  place: "Kolkata",
  area: "Kolkata",
  entries: [
    { name: "IIM Calcutta", slug: "iim-calcutta", place: "Joka", nirf: 7, exams: "CAT", cutoffKey: "IIM Calcutta (IIMC)", kind: "IIM", note: "No. 7 in India; India's first IIM." },
    { name: "IIFT Kolkata", slug: "iift-kolkata", place: "Kolkata", nirf: 17, nirfNote: "IIFT is ranked as one institute", exams: "CAT", cutoffKey: "Indian Institute Of Foreign Trade (IIFT)", kind: "Government", note: "IIFT's second campus; same MBA (IB) and admission as Delhi." },
    { name: "IMI Kolkata", slug: "imi-kolkata", place: "Alipore", nirf: 42, exams: "CAT, XAT, GMAT", cutoffKey: "International Management Institute (IMI), Bhubneshwar/Kolkata", kind: "Private", note: "No. 42 in India in NIRF 2025." },
    { name: "IISWBM", slug: "iiswbm", place: "College Square", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, MAT, XAT", kind: "Government-aided", note: "India's first management school (1953), affiliated to the University of Calcutta." },
    { name: "Praxis Business School", slug: "praxis-business-school-kolkata", place: "Kolkata", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, GMAT, MAT", kind: "Private", note: "Known for its PGDM in business analytics." },
    { name: "Calcutta Business School", slug: "calcutta-business-school-kolkata", place: "Bishnupur", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, MAT, CMAT", kind: "Private", note: "PGDM institute on the southern edge of the city." },
  ],
  about: [
    "IIM Calcutta (No. 7 in India) dominates Kolkata. IIFT's Kolkata campus shares IIFT's NIRF rank (17) and admission process, and IMI Kolkata is ranked 42nd.",
  ],
}

const AHMEDABAD: TopMbaList = {
  pageSlug: "mba-colleges-in-ahmedabad",
  place: "Ahmedabad",
  area: "Ahmedabad and Gandhinagar",
  entries: [
    { name: "IIM Ahmedabad", slug: "iim-ahmedabad", place: "Vastrapur", nirf: 1, exams: "CAT", cutoffKey: "IIM Ahmedabad (IIMA)", kind: "IIM", note: "No. 1 in India in every NIRF Management ranking." },
    { name: "MICA", slug: "mica-ahmedabad", place: "Shela", nirf: 33, exams: "CAT, XAT, GMAT", cutoffKey: "MICA, Ahmedabad", kind: "Private", note: "No. 33 in India; India's best-known school for marketing and communications." },
    { name: "Institute of Management, Nirma University", slug: "institute-of-management-nirma-university-ahmedabad", place: "S G Highway", nirf: 53, exams: "CAT", cutoffKey: "Nirma University, Ahmedabad", kind: "Private university", note: "No. 53 in India; CAT cutoff around 81 percentile." },
    { name: "Amrut Mody School of Management, Ahmedabad University", slug: "ahmedabad-university-amrut-mody-school-of-management", place: "Navrangpura", nirfNote: "Not in the NIRF 2025 top 100", exams: "CAT, XAT, GMAT, CMAT, MAT", cutoffKey: "Ahmedabad University", kind: "Private university", note: "CAT cutoff around 72 percentile in our data." },
  ],
  about: [
    "Ahmedabad is home to IIM Ahmedabad, ranked No. 1 in India in every NIRF Management list since 2016. MICA (No. 33) and Nirma (No. 53) are the city's other NIRF top-100 schools. IRMA (No. 54) is about 70 km away in Anand.",
  ],
}

const GURGAON: TopMbaList = {
  pageSlug: "mba-colleges-in-gurgaon",
  place: "Gurgaon",
  area: "Gurugram",
  entries: [
    { name: "MDI Gurgaon", slug: "mdi-gurgaon", place: "Sukhrali", nirf: 9, exams: "CAT, GMAT", cutoffKey: "Management Development Institute (MDI), Gurgaon", kind: "Private (autonomous)", note: "No. 9 in India in NIRF 2025." },
    { name: "Great Lakes Institute of Management, Gurgaon", slug: "glim-gurgaon", place: "Gurugram", nirf: 50, exams: "CAT, XAT, GMAT, CMAT", cutoffKey: "Great Lakes Institute of Management, Chennai/Gurgaon", kind: "Private", note: "No. 50 in India in NIRF 2025." },
    { name: "BML Munjal University", slug: "bml-munjal-university-school-of-management-gurgaon", place: "Sidhrawali", nirf: 77, exams: "CAT, XAT, GMAT, CMAT, MAT", kind: "Private university", note: "No. 77 in India in NIRF 2025." },
    { name: "Masters' Union", slug: "masters-union", place: "DLF Cyber Park, Gurugram", nirfNote: "Not in NIRF (founded 2020)", exams: "Own test or CAT/GMAT/GRE + interview", kind: "Private", note: "Industry-taught PGP; read our review for fees and audited placements." },
  ],
  about: [
    "MDI Gurgaon (No. 9 in India) is the clear first choice in Gurugram. Great Lakes Gurgaon and BML Munjal University are also in the NIRF 2025 top 100. Delhi's schools are a short commute away; see the Delhi NCR list for those.",
  ],
}

const NOIDA: TopMbaList = {
  pageSlug: "mba-colleges-in-noida",
  place: "Noida",
  area: "Noida and Greater Noida",
  entries: [
    { name: "Jaipuria Institute of Management, Noida", slug: "jaipuria-institute-of-management-noida", place: "Sector 62", nirf: 41, exams: "CAT, XAT, CMAT, MAT", kind: "Private", note: "No. 41 in India; the highest-ranked B-school in Noida." },
    { name: "Amity Business School", slug: "amity-business-school-noida", place: "Sector 125", nirf: 49, exams: "CAT, XAT, CMAT, MAT", kind: "Private university", note: "Amity University is No. 49 in India in NIRF 2025." },
    { name: "BIMTECH", slug: "bimtech", place: "Greater Noida", nirf: 61, exams: "CAT, XAT, CMAT, MAT, GMAT", cutoffKey: "Birla Institute of Management Technology, Greater Noida", kind: "Private", note: "No. 61 in India in NIRF 2025." },
  ],
  about: [
    "Noida's NIRF top-100 business schools are Jaipuria (No. 41), Amity (No. 49) and BIMTECH in Greater Noida (No. 61). IIM Lucknow's Noida campus runs programmes for working professionals only, not the two-year MBA after graduation.",
  ],
}

const LUCKNOW: TopMbaList = {
  pageSlug: "mba-colleges-in-lucknow",
  place: "Lucknow",
  area: "Lucknow",
  entries: [
    { name: "IIM Lucknow", slug: "iim-lucknow", place: "Prabandh Nagar", nirf: 5, exams: "CAT", cutoffKey: "IIM Lucknow (IIML)", kind: "IIM", note: "No. 5 in India in NIRF 2025." },
    { name: "Jaipuria Institute of Management, Lucknow", slug: "jaipuria-institute-of-management-lucknow", place: "Gomti Nagar", nirf: 67, exams: "CAT, XAT, CMAT, MAT", kind: "Private", note: "No. 67 in India in NIRF 2025." },
    { name: "BBAU School for Management", slug: "babasaheb-bhimrao-ambedkar-university-school-for-management-lucknow", place: "Raebareli Road", nirf: 79, exams: "CUET-PG", kind: "Government (central university)", note: "BBAU is No. 79 in India in NIRF 2025." },
  ],
  about: [
    "IIM Lucknow (No. 5 in India) is one of the four oldest IIMs. Jaipuria Lucknow (No. 67) and Babasaheb Bhimrao Ambedkar University (No. 79) are the city's other NIRF top-100 schools; the University of Lucknow is ranked 100th.",
  ],
}

const INDORE: TopMbaList = {
  pageSlug: "mba-colleges-in-indore",
  place: "Indore",
  area: "Indore",
  entries: [
    { name: "IIM Indore", slug: "iim-indore", place: "Rau", nirf: 8, exams: "CAT", cutoffKey: "IIM Indore (IIMI)", kind: "IIM", note: "No. 8 in India; also runs the 5-year IPM after Class 12." },
    { name: "IIPS, DAVV", slug: "iips-indore", place: "Takshashila Campus", nirfNote: "Not in the NIRF 2025 top 100", exams: "Check DAVV's admission notice", kind: "Government (state university)", note: "Devi Ahilya University's management institute; low fee." },
    { name: "NMIMS Indore", slug: "nmims-indore", place: "Indore", nirfNote: "Ranked with NMIMS Mumbai", exams: "NMAT", kind: "Private (deemed university)", note: "NMIMS' Indore campus." },
    { name: "Jaipuria Institute of Management, Indore", slug: "jaipuria-institute-of-management-indore", place: "Indore", nirfNote: "Not ranked separately in NIRF", exams: "CAT, XAT, CMAT, MAT", kind: "Private", note: "Jaipuria's Indore PGDM campus." },
  ],
  about: [
    "IIM Indore (No. 8 in India) is the only Indore B-school in the NIRF 2025 top 100. IIPS at Devi Ahilya University is the main low-fee government option.",
  ],
}

const JAIPUR: TopMbaList = {
  pageSlug: "mba-colleges-in-jaipur",
  place: "Jaipur",
  area: "Jaipur",
  entries: [
    { name: "DMS, MNIT Jaipur", slug: "department-of-management-studies-mnit-jaipur", place: "Malviya Nagar", nirf: 62, exams: "CAT", kind: "Government (NIT)", note: "No. 62 in India; the highest-ranked B-school in Jaipur." },
    { name: "Jaipuria Institute of Management, Jaipur", slug: "jaipuria-institute-of-management-jaipur", place: "Jaipur", nirf: 74, exams: "CAT, XAT, CMAT, MAT", kind: "Private", note: "No. 74 in India in NIRF 2025." },
    { name: "Manipal University Jaipur", slug: "manipal-university-jaipur", place: "Dehmi Kalan", nirf: 81, exams: "CAT, XAT, CMAT, MAT", kind: "Private university", note: "No. 81 in India in NIRF 2025." },
    { name: "IBS Jaipur (ICFAI)", slug: "icfai-business-school-jaipur", place: "Jaipur", nirfNote: "Ranked with IBS Hyderabad", exams: "IBSAT", kind: "Private", note: "ICFAI's Jaipur campus." },
  ],
  about: [
    "Jaipur's NIRF 2025 top-100 business schools are MNIT Jaipur's Department of Management Studies (No. 62), Jaipuria Jaipur (No. 74) and Manipal University Jaipur (No. 81). IIM Udaipur (No. 21) is the nearest IIM.",
  ],
}

const BHUBANESWAR: TopMbaList = {
  pageSlug: "mba-colleges-in-bhubaneswar",
  place: "Bhubaneswar",
  area: "Bhubaneswar",
  entries: [
    { name: "XIM University (XIMB)", slug: "ximb", place: "Bhubaneswar", nirf: 45, exams: "XAT, CAT, GMAT", cutoffKey: "Xavier Institute of Management, Bhubaneswar", kind: "Private university", note: "No. 45 in India in NIRF 2025." },
    { name: "Siksha 'O' Anusandhan", place: "Bhubaneswar", nirf: 66, exams: "CAT, XAT, MAT, OJEE", kind: "Private (deemed university)", note: "No. 66 in India in NIRF 2025." },
    { name: "KSOM, KIIT University", slug: "ksom", place: "Patia", nirf: 68, exams: "KIITEE, CAT, XAT, MAT", kind: "Private (deemed university)", note: "KIIT is No. 68 in India in NIRF 2025." },
    { name: "IMI Bhubaneswar", slug: "imi-bhubaneswar", place: "Bhubaneswar", nirf: 94, exams: "CAT, XAT, GMAT", kind: "Private", note: "No. 94 in India in NIRF 2025." },
  ],
  about: [
    "Bhubaneswar has four NIRF 2025 top-100 management schools: XIM University (No. 45), Siksha 'O' Anusandhan (No. 66), KIIT (No. 68) and IMI Bhubaneswar (No. 94). IIM Sambalpur (No. 34) is the nearest IIM.",
  ],
}

export const TOP_MBA_LISTS: TopMbaList[] = [
  INDIA, DELHI, MUMBAI, PUNE, BANGALORE, HYDERABAD, CHENNAI, KOLKATA, AHMEDABAD, GURGAON, NOIDA, LUCKNOW, INDORE, JAIPUR, BHUBANESWAR,
]

/** ISO date the lists were last checked; used as the sitemap lastmod for these pages. */
export const LISTS_CHECKED_ISO = "2026-12-21"

/** Links to every list page, India first: for MBA blogs, percentile pages and hubs. */
export const TOP_MBA_LIST_LINKS: { href: string; label: string }[] = [
  { href: "/best-colleges/mba-colleges", label: "Top MBA colleges in India" },
  ...[
    "mba-colleges-in-delhi", "mba-colleges-in-mumbai", "mba-colleges-in-pune", "mba-colleges-in-bangalore",
    "mba-colleges-in-hyderabad", "mba-colleges-in-chennai", "mba-colleges-in-kolkata", "mba-colleges-in-ahmedabad",
    "mba-colleges-in-gurgaon", "mba-colleges-in-noida", "mba-colleges-in-lucknow", "mba-colleges-in-indore",
    "mba-colleges-in-jaipur", "mba-colleges-in-bhubaneswar",
  ].map((slug) => {
    const place = slug.replace("mba-colleges-in-", "")
    const name = place.charAt(0).toUpperCase() + place.slice(1)
    return { href: `/best-colleges/${slug}`, label: `Best MBA colleges in ${name}` }
  }),
]

/** Slugs that are only aliases of another list page (canonical points elsewhere): keep them out of sitemaps. */
export const TOP_MBA_ALIAS_SLUGS = new Set(TOP_MBA_LISTS.flatMap((l) => l.aliases ?? []))

/** Other spellings and suburbs that belong to a city list's area. */
const CITY_WORDS: Record<string, string[]> = {
  Delhi: ["delhi", "new delhi"],
  Mumbai: ["mumbai", "navi mumbai", "thane", "bombay"],
  Pune: ["pune", "pimpri", "chinchwad"],
  Bangalore: ["bangalore", "bengaluru"],
  Hyderabad: ["hyderabad", "secunderabad"],
  Chennai: ["chennai"],
  Kolkata: ["kolkata", "calcutta"],
  Ahmedabad: ["ahmedabad", "gandhinagar"],
  Gurgaon: ["gurgaon", "gurugram"],
  Noida: ["noida", "greater noida"],
  Lucknow: ["lucknow"],
  Indore: ["indore"],
  Jaipur: ["jaipur"],
  Bhubaneswar: ["bhubaneswar", "bhubneshwar"],
}

function mentionsCity(text: string, place: string): boolean {
  const t = ` ${text.toLowerCase().replace(/[^a-z]+/g, " ")} `
  return (CITY_WORDS[place] ?? [place.toLowerCase()]).some((w) => t.includes(` ${w} `))
}

/**
 * The city list for a B-school that is not ranked on any list itself, so every MBA
 * college page in a listed city links to that city's ranking. The college's own
 * name or slug wins over its stored location, which is missing or wrong for some
 * colleges (several Ahmedabad schools are stored as "Odisha, Berhampur").
 */
export function cityListForCollege(slug: string, name: string, city: string): TopMbaList | null {
  const cities = TOP_MBA_LISTS.filter((l) => l.place !== "India")
  const byName = cities.find((l) => mentionsCity(`${name} ${slug.replace(/-/g, " ")}`, l.place))
  if (byName) return byName
  return city ? cities.find((l) => mentionsCity(city, l.place)) ?? null : null
}

/** CAT_CUTOFFS name -> microsite slug, for schools on these lists. */
export function slugForCutoffName(name: string): string | null {
  for (const l of TOP_MBA_LISTS) {
    const e = l.entries.find((x) => x.cutoffKey === name && x.slug)
    if (e?.slug) return e.slug
  }
  return null
}

export function getTopMbaList(pageSlug: string): TopMbaList | null {
  return TOP_MBA_LISTS.find((l) => l.pageSlug === pageSlug || l.aliases?.includes(pageSlug)) ?? null
}

/** City lists (and India) that include this microsite, with its position: for links from B-school pages. */
export function listsForCollege(slug: string): { list: TopMbaList; position: number }[] {
  const out: { list: TopMbaList; position: number }[] = []
  for (const list of TOP_MBA_LISTS) {
    const i = list.entries.findIndex((e) => e.slug === slug)
    if (i >= 0) out.push({ list, position: i + 1 })
  }
  return out
}

// ─── Copy ─────────────────────────────────────────────────────────────────────

const topN = (l: TopMbaList) => Math.min(10, l.entries.length)
const isIndia = (l: TopMbaList) => l.place === "India"

export function topListTitle(l: TopMbaList): string {
  const n = topN(l)
  if (isIndia(l)) return `Top MBA Colleges in India ${MBA_YEAR}: Top 10 & Top 25 by NIRF Rank`
  return n >= 5
    ? `Best MBA Colleges in ${l.place} ${MBA_YEAR}: Top ${n} by NIRF, Fees & Cutoff`
    : `Best MBA Colleges in ${l.place} ${MBA_YEAR}: NIRF Rank, Fees & Cutoff`
}

export function topListH1(l: TopMbaList): string {
  return isIndia(l)
    ? `Top MBA Colleges in India ${MBA_YEAR}`
    : `Best MBA Colleges in ${l.place} ${MBA_YEAR}`
}

export function topListDescription(l: TopMbaList): string {
  const names = l.entries.slice(0, 3).map((e) => e.name).join(", ")
  return isIndia(l)
    ? `Top 10 and top 25 MBA colleges in India by the official NIRF 2025 ranking: ${names} and more, with CAT cutoffs, fees and placements. Plus FMS, JBIMS and ISB, which are not in NIRF.`
    : `Top ${topN(l)} MBA colleges in ${l.area} for ${MBA_YEAR}: ${names} and more, ordered by NIRF 2025 rank and CAT cutoff, with fees, placements and accepted exams.`
}

export function topListIntro(l: TopMbaList): string {
  const ranked = l.entries.filter((e) => e.nirf).length
  if (isIndia(l)) {
    return `These are the top ${l.entries.length} MBA colleges in India in NIRF 2025 Management, the Ministry of Education's official ranking and the latest available (NIRF 2026 had not been released as of ${LISTS_CHECKED_ON}). For each one we show the main entrance exam, the previous-cycle CAT cutoff where we have it, and the fee and placement figures from its EduNext page.`
  }
  return `The ${l.entries.length} best MBA colleges in ${l.area} for the ${MBA_YEAR}-${String(MBA_YEAR + 2).slice(2)} batch, ${ranked ? `${ranked} of them ranked in the NIRF 2025 Management top 100` : "with their NIRF 2025 status"}. Schools that don't take part in NIRF are placed by their CAT cutoff, so nothing is ranked on opinion alone where data exists. Fees and placements come from each college's EduNext page.`
}

export function topListMethod(): string[] {
  return [
    `NIRF-ranked schools keep their NIRF ${NIRF_YEAR} Management order. NIRF ${NIRF_YEAR} is the latest official ranking; NIRF 2026 had not been published as of ${LISTS_CHECKED_ON}.`,
    "Schools that don't take part in NIRF (for example FMS Delhi, JBIMS and ISB) are placed next to ranked schools with a similar previous-cycle CAT cutoff, from the same data as our CAT college predictor.",
    "Schools that are neither ranked nor in our cutoff data, mostly those that admit through SNAP, NMAT or a state CET, come last, in our editorial order.",
    `Last checked ${LISTS_CHECKED_ON}. No college pays to be on this list or to move up it. Schools marked "EduNext partner" have an admissions partnership with us; their position follows the same rules.`,
  ]
}

export function topListFaqs(l: TopMbaList): { q: string; a: string }[] {
  const top = l.entries.slice(0, topN(l))
  const where = isIndia(l) ? "India" : l.place
  const faqs: { q: string; a: string }[] = []
  faqs.push({
    q: `Which are the top ${top.length} MBA colleges in ${where}?`,
    a: `${top.map((e, i) => `${i + 1}. ${e.name}`).join(", ")}. The order follows NIRF 2025 Management, with schools outside NIRF placed by CAT cutoff.`,
  })
  for (const f of l.faqs ?? []) faqs.push(f)
  const gov = l.entries.filter((e) => /Government|IIM|IIT|NIT/.test(e.kind)).map((e) => e.name)
  if (!isIndia(l) && gov.length) {
    faqs.push({
      q: `Which are the government MBA colleges in ${l.place}?`,
      a: `On this list: ${gov.join(", ")}. Government and IIM/IIT schools usually cost less than private PGDMs but need higher entrance scores.`,
    })
  }
  const catSchools = l.entries.filter((e) => catCutoffFor(e) !== null)
  if (catSchools.length >= 2) {
    const lo = catSchools.reduce((a, b) => (catCutoffFor(a)! < catCutoffFor(b)! ? a : b))
    const hi = catSchools.reduce((a, b) => (catCutoffFor(a)! > catCutoffFor(b)! ? a : b))
    faqs.push({
      q: `What CAT percentile do I need for a top MBA college in ${where}?`,
      a: `In our previous-cycle data the general-category CAT cutoffs on this list range from about ${catCutoffFor(lo)} percentile (${lo.name}) to about ${catCutoffFor(hi)} percentile (${hi.name}). Cutoffs change every year and differ by category; check our CAT college predictor for your score.`,
    })
  }
  return faqs.slice(0, 7)
}
