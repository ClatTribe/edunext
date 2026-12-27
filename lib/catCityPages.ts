// City x CAT percentile pages (/mba-colleges-by-cat-percentile/[percentile]/[city]),
// for searches like "MBA colleges in Pune for 80 percentile".
//
// Cutoffs come only from lib/catCutoffs.ts (previous admission cycle). Each city
// lists the schools from that file that are in the city. A page is built only when
// the city has at least MIN_OPTIONS schools at or below that percentile, and only
// when it adds at least MIN_NEW schools over the city's previous page, so we never
// publish thin or near-identical pages.

import { CAT_CUTOFFS } from "./catCutoffs"
import { CAT_PERCENTILES } from "./mbaLinks"
import { getTopMbaList, type TopMbaEntry } from "./mbaTopLists"

export interface CityCutoffSchool {
  /** Exact name in CAT_CUTOFFS. */
  cutoffKey: string
  /** Shorter display name, when the cutoff name is long or unclear. */
  name?: string
  /** EduNext microsite slug; linked only if the microsite exists. */
  slug?: string
  place: string
}

export interface CatCity {
  key: string
  /** As used in titles: "Pune", "Delhi NCR". */
  name: string
  /** The matching /best-colleges list page. */
  topListSlug: string
  note: string
  schools: CityCutoffSchool[]
}

export const MIN_OPTIONS = 5
export const MIN_NEW = 2

export const CAT_CITIES: CatCity[] = [
  {
    key: "delhi",
    name: "Delhi NCR",
    topListSlug: "mba-colleges-in-delhi",
    note: "This page covers Delhi NCR: New Delhi, Gurugram, Noida, Greater Noida and Ghaziabad. FMS, DMS IIT Delhi, IIFT and the Department of Business Economics are government schools with much lower fees than the private PGDM institutes.",
    schools: [
      { cutoffKey: "Faculty of Management Studies (FMS), New Delhi", name: "FMS Delhi", slug: "fms-delhi", place: "North Campus, Delhi" },
      { cutoffKey: "Management Development Institute (MDI), Gurgaon", name: "MDI Gurgaon", slug: "mdi-gurgaon", place: "Gurugram" },
      { cutoffKey: "Indian Institute Of Foreign Trade (IIFT)", name: "IIFT Delhi", slug: "iift-delhi", place: "Qutab Institutional Area, New Delhi" },
      { cutoffKey: "Department of Management Studies, IIT Delhi", name: "DMS, IIT Delhi", slug: "dms-iit-delhi", place: "Hauz Khas, New Delhi" },
      { cutoffKey: "Department of Finance and Business Economics, DU", name: "Department of Business Economics, DU", slug: "department-of-business-economics-delhi-university", place: "South Campus, Delhi" },
      { cutoffKey: "International Management Institute (IMI), Delhi", name: "IMI Delhi", slug: "imi-delhi", place: "Qutab Institutional Area, New Delhi" },
      { cutoffKey: "Institute of Management Technology (IMT), Ghaziabad", name: "IMT Ghaziabad", slug: "imt-ghaziabad", place: "Ghaziabad" },
      { cutoffKey: "Delhi School of Economics", slug: "delhi-school-of-economics", place: "North Campus, Delhi" },
      { cutoffKey: "FORE School of Management (FSM), Delhi", name: "FORE School of Management", slug: "fsm-delhi", place: "Qutab Institutional Area, New Delhi" },
      { cutoffKey: "Lal Bahadur Shastri Institute of Management (LBSIM), New Delhi", name: "LBSIM Delhi", slug: "lbsim-delhi", place: "Dwarka, New Delhi" },
      { cutoffKey: "Great Lakes Institute of Management, Chennai/Gurgaon", name: "Great Lakes Institute of Management, Gurgaon", slug: "glim-gurgaon", place: "Gurugram" },
      { cutoffKey: "Birla Institute of Management Technology, Greater Noida", name: "BIMTECH", slug: "bimtech", place: "Greater Noida" },
      { cutoffKey: "IILM University, Gurugram/Greater Noida/New Delhi", name: "IILM University", place: "Gurugram, Greater Noida and New Delhi" },
      { cutoffKey: "Shiv Nadar University", slug: "shiv-nadar-university-admission-2025-courses-fees-cutoff-placement", place: "Greater Noida" },
      { cutoffKey: "JINS, Kalkaji, New Delhi", name: "JIMS Kalkaji", slug: "jims-kalkaji", place: "Kalkaji, New Delhi" },
      { cutoffKey: "Asian Business School (ABS), Noida", name: "Asian Business School", slug: "asian-business-school-noida", place: "Noida" },
      { cutoffKey: "NDIM, New Delhi", name: "NDIM Delhi", slug: "ndim-delhi", place: "Tughlakabad, New Delhi" },
      { cutoffKey: "FIIB, New Delhi", name: "FIIB Delhi", slug: "fortune-institute-of-international-business-new-delhi", place: "Vasant Vihar, New Delhi" },
      { cutoffKey: "Amity University - Multi City", name: "Amity Business School", slug: "amity-business-school-noida", place: "Noida (multi-campus cutoff)" },
      { cutoffKey: "GNIOT, Greater Noida", name: "GNIOT Institute of Management Studies", slug: "gniot-institute-of-management-studies-greater-noida", place: "Greater Noida" },
      { cutoffKey: "FOSTIIMA Business School, New Delhi", name: "FOSTIIMA Business School", slug: "fostiima-business-school-new-delhi", place: "Dwarka, New Delhi" },
      { cutoffKey: "Jaipuria Institute of Management", name: "Jaipuria Institute of Management, Noida", slug: "jaipuria-institute-of-management-noida", place: "Noida (multi-campus cutoff)" },
    ],
  },
  {
    key: "mumbai",
    name: "Mumbai",
    topListSlug: "mba-colleges-in-mumbai",
    note: "Mumbai includes Navi Mumbai here. JBIMS and several other Mumbai schools fill Maharashtra-quota seats through MAH-CET and all-India seats through CAT and other national exams, in the state CET Cell's CAP rounds, so check both routes.",
    schools: [
      { cutoffKey: "Jamnalal Bajaj Institute of Management Studies (JBIMS), Maharashtra", name: "JBIMS Mumbai", slug: "jbims-mumbai", place: "Churchgate" },
      { cutoffKey: "Shailesh J Mehta School of Management (SJMSoM), IIT Bombay", name: "SJMSOM, IIT Bombay", slug: "sjmsom", place: "Powai" },
      { cutoffKey: "IIM Mumbai", slug: "iim-mumbai", place: "Powai" },
      { cutoffKey: "Tata Institute of Social Sciences (TISS)", name: "TISS Mumbai", slug: "tiss-mumbai", place: "Deonar" },
      { cutoffKey: "SP Jain Institute of Management & Research (SPJIMR), Mumbai", name: "SPJIMR", slug: "spjimr", place: "Andheri West" },
      { cutoffKey: "SDA Bocconi Asia Center, Mumbai", name: "SDA Bocconi Asia Center", slug: "sda-bocconi-asia-center-mumbai", place: "Mumbai" },
      { cutoffKey: "K J Somaiya Institute of Management Studies and Research, Mumbai", name: "K J Somaiya Institute of Management", slug: "kj-somaiya", place: "Vidyavihar" },
      { cutoffKey: "Jio Institute, Mumbai", name: "Jio Institute", slug: "jio-institute-navi-mumbai", place: "Navi Mumbai" },
      { cutoffKey: "BITSoM, Mumbai", name: "BITSoM", slug: "bitsom", place: "Mumbai" },
      { cutoffKey: "Welingkar Institute of Management, Mumbai/Bengaluru", name: "Welingkar Institute of Management", slug: "welingkar-mumbai-fees-admission-2026-courses-cutoff-ranking-placement", place: "Matunga" },
      { cutoffKey: "ITM Business School, Navi Mumbai", name: "ITM Business School", place: "Kharghar, Navi Mumbai" },
      { cutoffKey: "NL Dalmia, Mumbai", name: "N. L. Dalmia Institute of Management", slug: "n-l-dalmia-institute-of-management-studies-and-research-mumbai", place: "Mira Road" },
      { cutoffKey: "SIES Graduate School of Technology College, Navi Mumbai", name: "SIES, Navi Mumbai", place: "Nerul, Navi Mumbai" },
      { cutoffKey: "Vijaybhoomi University, Karjat, Greater Mumbai", name: "Vijaybhoomi University", slug: "vijaybhoomi-university-mumbai", place: "Karjat" },
    ],
  },
  {
    key: "pune",
    name: "Pune",
    topListSlug: "mba-colleges-in-pune",
    note: "Pune's highest-ranked B-schools, the Symbiosis institutes, admit through SNAP and not CAT, and PUMBA (Pune University) fills its seats through the Maharashtra CAP rounds. The table above covers the Pune schools in our CAT cutoff data.",
    schools: [
      { cutoffKey: "D. Y. Patil Vidyapeeth (DPU)", name: "Dr. D. Y. Patil Vidyapeeth (DPU)", slug: "dpu", place: "Pimpri" },
      { cutoffKey: "MIT World Peace University, Pune", name: "MIT World Peace University", place: "Kothrud" },
      { cutoffKey: "FLAME University", name: "FLAME University", slug: "flame-university-pune", place: "Lavale" },
      { cutoffKey: "ISBN, Pune", place: "Pune" },
      { cutoffKey: "IIEBM, Indus Business School, Pune", name: "IIEBM Indus Business School", slug: "iiebm-pune", place: "Wakad" },
      { cutoffKey: "ASM-IBMR, Pune", name: "ASM's IBMR", slug: "asms-institute-of-business-management-research-pune", place: "Chinchwad" },
    ],
  },
  {
    key: "bangalore",
    name: "Bangalore",
    topListSlug: "mba-colleges-in-bangalore",
    note: "Bangalore includes the TAPMI Bengaluru campus. Many private Bangalore schools also accept MAT, CMAT and KMAT, so a lower CAT score is not the only route in.",
    schools: [
      { cutoffKey: "IIM Bangalore (IIMB)", name: "IIM Bangalore", slug: "iim-bangalore", place: "Bannerghatta Road" },
      { cutoffKey: "T.A. Pai Management Institute (TAPMI), Manipal/Bengaluru", name: "TAPMI Bengaluru", slug: "tapmi-bengaluru-campus-bangalore", place: "Bengaluru campus" },
      { cutoffKey: "Welingkar Institute of Management, Mumbai/Bengaluru", name: "Welingkar Bengaluru", slug: "welingkar-bangalore", place: "Electronic City" },
      { cutoffKey: "Indus Business Academy, Bengaluru", name: "Indus Business Academy", slug: "indus-business-academy-bangalore", place: "Kanakapura Road" },
      { cutoffKey: "Jagdish Sheth School of Management - IFIM Business School", name: "JAGSoM (formerly IFIM)", slug: "jagsom-bangalore", place: "Electronic City" },
      { cutoffKey: "Christ University, Bengaluru", name: "Christ University", slug: "christ-university-bangalore", place: "Hosur Road" },
      { cutoffKey: "XIME, Bengaluru", name: "XIME Bangalore", slug: "xime-bangalore", place: "Electronic City" },
      { cutoffKey: "Chanakya University, Bengaluru", name: "Chanakya University", slug: "chanakya-university-bangalore", place: "Devanahalli" },
      { cutoffKey: "IIBS, Bangalore", name: "IIBS Bangalore", slug: "iibs-bangalore", place: "Bengaluru" },
      { cutoffKey: "ISME, Bengaluru", name: "ISME Bengaluru", slug: "isme", place: "Bengaluru" },
      { cutoffKey: "Alliance University, Bengaluru", name: "Alliance University", slug: "alliance-university-bangalore", place: "Anekal" },
    ],
  },
]

export interface CitySchoolRow extends CityCutoffSchool {
  displayName: string
  cutoff: number
}

const cutoffByName = new Map(CAT_CUTOFFS.map((c) => [c.name, c.cutoff]))

export function citySchools(city: CatCity): CitySchoolRow[] {
  return city.schools
    .map((s) => {
      const cutoff = cutoffByName.get(s.cutoffKey)
      return cutoff === undefined ? null : { ...s, displayName: s.name ?? s.cutoffKey, cutoff }
    })
    .filter((r): r is CitySchoolRow => r !== null)
    .sort((a, b) => b.cutoff - a.cutoff)
}

export function splitAt(city: CatCity, p: number) {
  const all = citySchools(city)
  return { all, within: all.filter((s) => s.cutoff <= p), above: all.filter((s) => s.cutoff > p).reverse() }
}

/** Percentiles that get a page for this city, lowest first (see the rules at the top). */
export function builtPercentiles(city: CatCity): number[] {
  const out: number[] = []
  let last: Set<string> | null = null
  for (const p of CAT_PERCENTILES) {
    const names = new Set(splitAt(city, p).within.map((s) => s.cutoffKey))
    if (names.size < MIN_OPTIONS) continue
    const added = last ? [...names].filter((n) => !last!.has(n)).length : names.size
    if (added < MIN_NEW) continue
    out.push(p)
    last = names
  }
  return out
}

export function cityPercentileParams(): { percentile: string; city: string }[] {
  return CAT_CITIES.flatMap((c) => builtPercentiles(c).map((p) => ({ percentile: String(p), city: c.key })))
}

export function getCatCity(key: string): CatCity | null {
  return CAT_CITIES.find((c) => c.key === key) ?? null
}

export function cityPercentilePath(city: CatCity, p: number) {
  return `/mba-colleges-by-cat-percentile/${p}/${city.key}`
}

/** For the all-India percentile page: the best city page for someone at p (its own page, or the nearest lower one). */
export function cityLinksForPercentile(p: number): { href: string; label: string }[] {
  return CAT_CITIES.flatMap((c) => {
    const q = builtPercentiles(c).filter((x) => x <= p).pop()
    if (q === undefined) return []
    return [{
      href: cityPercentilePath(c, q),
      label: q === p ? `MBA colleges in ${c.name} for ${p} percentile` : `MBA colleges in ${c.name} from ${q} percentile`,
    }]
  })
}

/** Highly ranked schools on the city's best-colleges list that do not admit through CAT (SNAP, NMAT and so on). */
export function nonCatTopSchools(city: CatCity): TopMbaEntry[] {
  const list = getTopMbaList(city.topListSlug)
  return (list?.entries ?? []).filter((e) => !/\bCAT\b/.test(e.exams))
}
