// CAT 2026 result season: result facts, forms still open, and the matching used
// by the "colleges for my percentile" tool. Form dates come from FORMS_BY_TAB,
// so a date is only ever edited in components/forms-and-deadlines/constants.tsx.
import { CAT_CUTOFFS, type CatCutoffCollege } from "./catCutoffs"
import { IIM_CUTOFFS, type IimCategory } from "./iimCutoffs"
import { CAT_PERCENTILES } from "./mbaLinks"
import { ExamTab, FORMS_BY_TAB } from "../components/forms-and-deadlines/constants"

/** Figures from the CAT 2026 media release as reported by Collegedunia, 23 Dec 2026. */
export const CAT_RESULT = {
  declaredOn: "23 December 2026",
  appeared: "2.44 lakh",
  hundredPercentilers: 12,
  formsCheckedOn: "23 December 2026",
}

export const SHORTLIST_PATH = "/mba-colleges-by-cat-percentile"

export interface OpenForm {
  name: string
  lastDate: string
  closesAt: number
  link: string
  /** Previous-cycle general-category cutoff, when we have one. */
  cutoff: number | null
}

/** Entry name in the MBA forms list -> name in CAT_CUTOFFS. */
const FORM_CUTOFF_NAMES: Record<string, string> = {
  "TAPMI, Manipal": "T.A. Pai Management Institute (TAPMI), Manipal/Bengaluru",
  "Goa Institute of Management (GIM)": "Goa Institute of Management, Goa",
  "K J Somaiya Institute of Management, Mumbai": "K J Somaiya Institute of Management Studies and Research, Mumbai",
  "Christ University, Bengaluru (MBA)": "Christ University, Bengaluru",
  "DMS, IIT Delhi": "Department of Management Studies, IIT Delhi",
  "VGSoM, IIT Kharagpur": "Vinod Gupta School of Management (VGSoM), IIT Kharagpur",
}

/** End of the given calendar day in India. */
function endOfDayIst(date: string): number {
  return Date.parse(`${date} 23:59:59 GMT+0530`)
}

/** MBA forms with a published last date that has not passed, soonest first. */
export function openForms(now: number = Date.now()): OpenForm[] {
  return FORMS_BY_TAB[ExamTab.MBA]
    .filter((f) => f.status === "Open" && /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/.test(f.endDate))
    .map((f) => ({
      name: f.name,
      lastDate: f.endDate,
      closesAt: endOfDayIst(f.endDate),
      link: f.link,
      cutoff: CAT_CUTOFFS.find((c) => c.name === FORM_CUTOFF_NAMES[f.name])?.cutoff ?? null,
    }))
    .filter((f) => f.closesAt >= now)
    .sort((a, b) => a.closesAt - b.closesAt)
}

export interface Shortlist {
  /** IIMs whose published overall minimum for this category is met. */
  iims: { name: string; slug: string; minimum: number }[]
  /** Non-IIM schools whose previous general cutoff is at or below the score, closest first. */
  schools: CatCutoffCollege[]
  /** Schools up to 3 percentile above the score, closest first. */
  stretch: CatCutoffCollege[]
  /** Open forms within 3 percentile of the score, or with no known cutoff. */
  forms: OpenForm[]
  /** Closest percentile page at or below the score. */
  page: number | null
}

export function shortlistFor(percentile: number, category: IimCategory, now?: number): Shortlist {
  const schools = CAT_CUTOFFS.filter((c) => !c.name.startsWith("IIM ")).sort((a, b) => b.cutoff - a.cutoff)
  return {
    iims: IIM_CUTOFFS.flatMap((i) => {
      const minimum = i.cutoffs[category]?.overall
      return minimum != null && minimum <= percentile ? [{ name: i.name, slug: i.slug, minimum }] : []
    }).sort((a, b) => b.minimum - a.minimum),
    schools: schools.filter((c) => c.cutoff <= percentile),
    stretch: schools.filter((c) => c.cutoff > percentile && c.cutoff <= percentile + 3).reverse(),
    forms: openForms(now).filter((f) => f.cutoff === null || f.cutoff <= percentile + 3),
    page: [...CAT_PERCENTILES].reverse().find((p) => p <= percentile) ?? null,
  }
}
