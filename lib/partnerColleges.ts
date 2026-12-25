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
    applyUrl: "https://bit.ly/4fQ3Ybl",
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
    match: /itm business school/i,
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
    match: /alliance university|alliance school of business/i,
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
  return PARTNER_COLLEGES.filter((p) => p.match.test(name))
}
