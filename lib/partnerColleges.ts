// Admission partner colleges (EduNext / IPM Careers has an MoU with each).
// Apply links and codes are copied unchanged from
//   https://register.ipmcareer.com/mba-application-forms
//   https://register.ipmcareer.com/air1commandcenter/forms
// as of 11 Dec 2026. Scaler's link was given separately (25 Dec 2026). Do not edit the URLs: the UTM / referral parameters are
// how each college attributes the admission. Every placement of these cards
// carries a "Partner" label and a disclosure (ASCI: material connection).

export type PartnerTrack = "MBA" | "BBA" | "IPM"

export interface PartnerCollege {
  id: string
  name: string
  city: string
  /** Which landing sections this college appears in. IPM = 5-year integrated BBA+MBA. */
  tracks: PartnerTrack[]
  programme: string
  exams?: string
  applyUrl: string
  coupon?: { code: string; benefit?: string }
  /** Shown under the button, e.g. what to say on the form. */
  tip?: string
  /** "open" = form open now; "soon" = listed as opening soon on the source page. */
  status: "open" | "soon"
  lastDate?: string
  /** Matches the college name on /college/<slug> pages, to show the apply box there. */
  match: RegExp
  /** Names that fit `match` but are a different institute, or one this form does not serve. */
  not?: RegExp
  /** Programmes this form does not take, so it must not replace that school's own link. */
  notForApply?: RegExp
}

const MENTION = "If the form asks how you heard about the college, mention IPM Careers."

export const PARTNER_COLLEGES: PartnerCollege[] = [
  // ---------- MBA / PGDM ----------
  {
    id: "fbbs",
    name: "First Bridge Business School",
    city: "Gurugram",
    tracks: ["MBA"],
    programme: "PGDM 2027-29 / PGDM-X 2027-28",
    applyUrl: "https://register.ipmcareer.com/go/fbbs?src=mba-forms-card",
    coupon: { code: "FBBSGURU123", benefit: "₹500 off: ₹1,000 instead of ₹1,500" },
    status: "open",
    match: /first\s*bridge/i,
  },
  {
    id: "scaler",
    name: "Scaler School of Business",
    city: "Bengaluru",
    tracks: ["MBA"],
    // Scaler states it awards a certificate, not an MBA degree, so do not call it an MBA here.
    programme: "PGP in Management & Technology (18 months, full-time), an alternative to an MBA",
    exams: "Application and interviews, no CAT score required",
    applyUrl: "https://www.scaler.com/school-of-business?force-new-form-open=true&utm_campaign=edunextpartnership&utm_medium=p036&utm_source=part",
    status: "open",
    // Not plain "Scaler": /college/scaler-bangalore is the undergraduate School of Technology.
    match: /scaler school of business/i,
  },
  {
    id: "gibs",
    name: "GIBS Business School",
    city: "Bengaluru",
    tracks: ["MBA"],
    programme: "PGDM & MBA 2027",
    applyUrl: "https://register.ipmcareer.com/go/gibs?src=mba-forms-card",
    coupon: { code: "GIBSIMC2933", benefit: "₹250 off the application fee" },
    status: "open",
    match: /\bGIBS\b|global institute of business studies/i,
    // GIBS Rohini is Gitarattan International Business School, Delhi.
    not: /rohini|gitarattan/i,
  },
  {
    id: "lexicon",
    name: "Lexicon MILE",
    city: "Pune",
    tracks: ["MBA"],
    programme: "PGDM 2027-29",
    applyUrl: "https://register.ipmcareer.com/go/lexicon?src=mba-forms-card",
    coupon: { code: "LXEB543", benefit: "50% off the application fee" },
    status: "open",
    match: /lexicon/i,
    not: /hotel|media|animation/i,
  },
  {
    id: "imperial",
    name: "Imperial School of Business",
    city: "Pune",
    tracks: ["MBA"],
    programme: "PGDM 2027",
    applyUrl: "https://register.ipmcareer.com/go/imperial?src=mba-forms-card",
    coupon: { code: "IMPERIAL115", benefit: "Source code: enter it on the form" },
    status: "open",
    match: /imperial school of business/i,
  },
  {
    id: "isms",
    name: "ISMS (International School of Management Studies)",
    city: "Pune",
    tracks: ["MBA"],
    programme: "PGDM 2027",
    applyUrl: "https://register.ipmcareer.com/go/isms?src=mba-forms-card",
    coupon: { code: "ISMS718ON", benefit: "Enter it on the form" },
    status: "open",
    match: /international school of management studies|\bISMS\b/i,
    // ISMS Business School Bangalore is a different institute.
    not: /bangalore|bengaluru/i,
  },
  {
    id: "itm",
    name: "ITM Business School",
    city: "Navi Mumbai",
    tracks: ["MBA"],
    programme: "MBA iConnect 2027-29",
    applyUrl: "https://register.ipmcareer.com/go/itm?src=mba-forms-card",
    tip: MENTION,
    status: "open",
    match: /itm business school|\bITM (group of institutions )?navi mumbai/i,
    // The partnership is for the Navi Mumbai (Kharghar) campus only.
    not: /chennai|warangal|bangalore|bengaluru/i,
  },
  {
    id: "upes-mba",
    name: "UPES School of Business",
    city: "Dehradun",
    tracks: ["MBA"],
    programme: "MBA 2027",
    applyUrl: "https://register.ipmcareer.com/go/upes?src=mba-forms-card",
    tip: MENTION,
    status: "open",
    match: /\bUPES\b|university of petroleum (and|&) energy studies/i,
    not: /online|school of (law|design|advanced engineering)/i,
  },
  {
    id: "dbs-mba",
    name: "DBS Global University (Doon Business School)",
    city: "Dehradun",
    tracks: ["MBA"],
    programme: "MBA 2027",
    applyUrl: "https://register.ipmcareer.com/go/dbs?src=mba-forms-card",
    tip: MENTION,
    status: "open",
    match: /doon business school|dbs global/i,
  },
  {
    id: "uaiu",
    name: "Universal AI University",
    city: "Karjat (Mumbai)",
    tracks: ["MBA"],
    programme: "MBA / PGDM 2027-28",
    applyUrl: "https://register.ipmcareer.com/go/uaiu?src=mba-forms-card",
    status: "open",
    match: /universal ai university|universal business school/i,
    not: /mohali/i,
  },

  // ---------- BBA / IPM (undergraduate) ----------
  {
    id: "masters-union-ug",
    name: "Masters' Union",
    city: "Gurugram",
    tracks: ["BBA"],
    programme: "4-year UG: Technology & Business Management, Psychology & Marketing, Finance & Economics, Data Science & AI",
    exams: "Online Scholarship Test",
    applyUrl:
      "https://mastersunion.org/ug-technology-and-business-management?utm_source=IPM_Kanpur&utm_medium=Whatsapp&utm_campaign=Invite&utm_content=TBM",
    coupon: { code: "UGIPO", benefit: "20% discount for IPM Careers students" },
    status: "open",
    lastDate: "15 Dec 2026 (Round 1)",
    match: /masters['’]?\s*union/i,
  },
  {
    id: "ifmr-ug",
    name: "IFMR GSB, Krea University",
    city: "Sri City",
    tracks: ["IPM", "BBA"],
    programme: "Integrated BBA + MBA (5 years) / BBA (Hons)",
    exams: "IPMAT Indore / KAT",
    applyUrl:
      "https://ifmrgsbadmissions.krea.edu.in/ifmr-bba-programme-applynow?utm_source=IPM%20CAREER&utm_medium=Banner&utm_campaign=Kanpur&utm_content=header&_gl=1*1iztjz5*_ga*MTI0MDgwMDg2MC4xNjcwODU4Mzg4*_ga_K846DTLBHK*czE3Njc5NTQ0MjUkbzMwJGcwJHQxNzY3OTU0NDI1JGo2MCRsMCRoMA",
    status: "open",
    match: /\bIFMR\b|krea university/i,
  },
  {
    id: "nmims-npat",
    name: "NMIMS (NPAT 2027)",
    city: "Mumbai & other campuses",
    tracks: ["IPM", "BBA"],
    programme: "Integrated BBA-MBA (5 years), BBA, BBA (FinTech), BBA (International Business), B.Com, B.Sc. Finance and more",
    exams: "NPAT 2027",
    applyUrl: "https://npat.nmims.edu/?utm_source=IPM&utm_medium=NPATWidget&utm_campaign=NMIMSNPAT",
    status: "open",
    lastDate: "15 Feb 2027 (Phase 1), 30 Mar 2027 (Phase 2)",
    match: /\bNMIMS\b|narsee monjee/i,
    not: /online|\bCDOE\b/i,
    // These schools do not admit through NPAT.
    notForApply: /law|pharmacy|engineering|technology|architecture|agricultur|intellectual|design|performing|hospitality/i,
  },
  {
    id: "upes-ug",
    name: "UPES",
    city: "Dehradun",
    tracks: ["IPM", "BBA"],
    programme: "BBA / Integrated BBA-MBA / BA (Hons)",
    exams: "UPESMET-UG / CUET / Board merit",
    applyUrl: "https://admission.upes.ac.in/Login?BCode=ysApp0gAXIDFHAhVkG75bw%3D%3D",
    status: "open",
    match: /\bUPES\b|university of petroleum (and|&) energy studies/i,
    not: /online/i,
  },
  {
    id: "alliance-ug",
    name: "Alliance University",
    city: "Bengaluru",
    tracks: ["BBA"],
    programme: "BBA (Hons) & B.Com (Hons) 2027-31",
    exams: "IPMAT Indore / Alliance entrance",
    applyUrl:
      "https://apply.alliance.edu.in/undergraduate-application-form-for-2027?utm_source=IPMcareer&utm_medium=Kanpur&utm_campaign=BBA2026",
    status: "open",
    match: /alliance university|alliance school of/i,
    not: /online/i,
  },
  {
    id: "bennett-ug",
    name: "Bennett University",
    city: "Greater Noida",
    tracks: ["IPM", "BBA"],
    programme: "BBA + MBA (5 years)",
    exams: "Bennett Entrance Test",
    applyUrl:
      "https://applications.bennett.edu.in/bu?utm_source=Consultant&utm_medium=VIVEK+SHUKLA(GURU+MANTRA)/2026-28/407&utm_campaign=Without+Coupon",
    status: "soon",
    match: /bennett university/i,
    not: /online/i,
  },
  {
    id: "dbs-ug",
    name: "Doon Business School",
    city: "Dehradun",
    tracks: ["BBA"],
    programme: "BA (Economics / Political Science + Management)",
    exams: "Interview based",
    applyUrl: "https://bit.ly/4bb8z6n",
    status: "soon",
    match: /doon business school|dbs global/i,
  },
  {
    id: "uttaranchal-ug",
    name: "Uttaranchal University",
    city: "Dehradun",
    tracks: ["BBA"],
    programme: "BBA / UG programmes",
    applyUrl: "https://www.uudoon.in/admissions/index.php?utm_source=UU6LV3535&utm_medium=Consultant&utm_campaign=UU6LV3535",
    status: "soon",
    match: /uttaranchal university/i,
    not: /online/i,
  },
  {
    id: "stride-ug",
    name: "Stride School",
    city: "Partner campuses",
    tracks: ["BBA"],
    programme: "BBA (3 years)",
    exams: "S-BAT",
    applyUrl:
      "https://apply.strideschool.ai/?utm_source=Consultant+&utm_medium=Offline+&utm_campaign=IPM+Careers+&utm_id=29/05/26&utm_content=navbar_desktop_cta",
    status: "soon",
    match: /stride school/i,
  },
]

export const PARTNER_DISCLOSURE =
  "Partner colleges: EduNext and IPM Careers have admission partnerships with these colleges and may receive a fee when a student joins. You apply on the college's own form at the same fee. Check dates and fees on the official site before you apply."

export function partnersFor(track: PartnerTrack | PartnerTrack[]): PartnerCollege[] {
  const want = Array.isArray(track) ? track : [track]
  return PARTNER_COLLEGES.filter((p) => p.tracks.some((t) => want.includes(t)))
}

/** Partner entries whose name matches a college name from the database. */
export function partnersForCollegeName(name: string | null | undefined): PartnerCollege[] {
  if (!name) return []
  return PARTNER_COLLEGES.filter((p) => matchesPartner(p, name))
}

function matchesPartner(p: PartnerCollege, name: string): boolean {
  return p.match.test(name) && !p.not?.test(name)
}

/** The one apply link for a partner. Use this instead of typing a partner URL anywhere else. */
export function partnerUrl(id: string): string {
  const p = PARTNER_COLLEGES.find((c) => c.id === id)
  if (!p) throw new Error(`Unknown partner college: ${id}`)
  return p.applyUrl
}

export interface ApplyLink {
  label: string
  url: string
  partner: boolean
}

/** Partner apply links for a college, e.g. UPES has one for MBA and one for BBA. Empty if not a partner. */
export function partnerApplyLinks(name: string | null | undefined): ApplyLink[] {
  return partnersForCollegeName(name)
    .filter((p) => !p.notForApply?.test(name ?? ""))
    .map((p) => ({
      label: p.tracks.includes("MBA") ? (p.id === "scaler" ? "Apply for PGP" : "Apply for MBA / PGDM") : "Apply for BBA / UG",
      url: p.applyUrl,
      partner: true,
    }))
}

/** For places with room for one button: a form that is open now wins, then the programme in the name. */
export function mainPartnerLink(name: string | null | undefined): string | null {
  const list = partnersForCollegeName(name).filter((p) => !p.notForApply?.test(name ?? ""))
  if (!list.length) return null
  const open = list.filter((p) => p.status === "open")
  const pool = open.length ? open : list
  const want: PartnerTrack = /business|management|\bMBA\b|PGDM/i.test(name ?? "") ? "MBA" : "BBA"
  return (pool.find((p) => p.tracks.includes(want)) ?? pool[0]).applyUrl
}

/**
 * Partners named in an article. Where a college has separate MBA and UG forms,
 * only the one that fits the article is returned (UG unless `prefer` is "MBA").
 */
export function partnersInText(text: string, prefer: "MBA" | "BBA" = "BBA"): PartnerCollege[] {
  const found = PARTNER_COLLEGES.filter((p) =>
    // "Lexicon" is also an ordinary word, so articles must name the school in full.
    (p.id === "lexicon" ? /lexicon mile/i : p.match).test(text)
  )
  const sameCollege = [["upes-mba", "upes-ug"], ["dbs-mba", "dbs-ug"]]
  return found.filter((p) => {
    const pair = sameCollege.find((ids) => ids.includes(p.id))
    return !pair || !pair.every((id) => found.some((f) => f.id === id)) || p.tracks.includes(prefer)
  })
}

/** Fee rows in the database can hold an older tagged Masters' Union link; swap in the current one. */
export function withPartnerFeeLinks<T>(fees: T): T {
  if (!fees) return fees
  return JSON.parse(
    JSON.stringify(fees).replace(/https:\/\/mastersunion\.org\/ug-[^"\\\s]*/g, () => partnerUrl("masters-union-ug"))
  )
}
