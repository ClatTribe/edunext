import Link from "next/link"
import type { Metadata } from "next"
import PartnerCollegesSection from "../../../components/partners/PartnerCollegesSection"
import { PARTNER_COLLEGES, partnersFor } from "../../../lib/partnerColleges"

const URL = "https://www.getedunext.com/application-forms-2027"

const title = "Application Forms 2027 Open Now: BBA, IPM & MBA Colleges | EduNext"
const description =
  "Apply to BBA, IPM (integrated BBA+MBA) and MBA/PGDM colleges for 2027 with direct application links and fee-discount codes: Masters' Union, NMIMS NPAT, IFMR Krea, UPES, Alliance, First Bridge, Scaler School of Business, GIBS, Lexicon MILE and more."

export const metadata: Metadata = {
  title,
  description,
  keywords:
    "BBA application form 2027, IPM application form 2027, integrated BBA MBA admission 2027, MBA application form 2027, PGDM admission 2027, application fee discount code, NPAT 2027 apply, Masters Union UG application",
  alternates: { canonical: URL },
  openGraph: { title, description, url: URL, type: "website" },
}

const FAQS = [
  {
    q: "Which BBA and IPM application forms are open for 2027?",
    a: "Masters' Union UG (Round 1 until 15 December 2026), NMIMS through NPAT 2027 (Phase 1 until 15 February 2027), IFMR GSB at Krea University, UPES and Alliance University are accepting applications. Bennett University, Doon Business School, Uttaranchal University and Stride School forms are opening soon.",
  },
  {
    q: "What is an IPM or integrated BBA + MBA programme?",
    a: "A five-year programme that combines an undergraduate management degree with an MBA, taken straight after Class 12. Besides the IIMs (through IPMAT and JIPMAT), private universities such as NMIMS, IFMR Krea, UPES and Bennett run integrated BBA-MBA programmes.",
  },
  {
    q: "Which MBA and PGDM colleges accept applications without a fixed last date?",
    a: "First Bridge Business School, GIBS Bengaluru, Lexicon MILE Pune, Imperial School of Business, ISMS Pune, ITM Business School, UPES School of Business, DBS Global University and Universal AI University accept 2027 applications on a rolling basis. Scaler School of Business in Bengaluru reviews applications for its 18-month PGP in weekly phases.",
  },
  {
    q: "How do I use an application fee discount code?",
    a: "Tap Apply now on the college's card: the code is copied for you and the college's official form opens. Paste the code in the coupon or referral field before paying the application fee.",
  },
]

export default function ApplicationForms2027Page() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Colleges accepting applications for 2027",
    itemListElement: PARTNER_COLLEGES.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${p.name}: ${p.programme}`,
    })),
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />

      <nav className="text-xs text-slate-500 mb-4">
        <Link href="/" className="hover:text-amber-400">Home</Link> / <span>Application forms 2027</span>
      </nav>
      <h1 className="text-3xl md:text-5xl font-extrabold text-white">Application forms 2027: BBA, IPM and MBA colleges open now</h1>
      <p className="mt-4 text-slate-400 max-w-3xl">
        Direct application links and fee-discount codes for our partner colleges. Pick your programme, tap Apply now and the code is
        copied for you before the college&apos;s official form opens.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <a href="#bba" className="rounded-full border border-amber-400/40 px-4 py-1.5 text-amber-300 hover:bg-amber-400/10">BBA ({partnersFor("BBA").length})</a>
        <a href="#ipm" className="rounded-full border border-amber-400/40 px-4 py-1.5 text-amber-300 hover:bg-amber-400/10">IPM / Integrated BBA+MBA ({partnersFor("IPM").length})</a>
        <a href="#mba" className="rounded-full border border-amber-400/40 px-4 py-1.5 text-amber-300 hover:bg-amber-400/10">MBA / PGDM ({partnersFor("MBA").length})</a>
      </div>

      <PartnerCollegesSection
        id="bba"
        className="mt-12"
        track="BBA"
        placement="hub-bba"
        title="BBA application forms 2027"
        intro="Undergraduate management programmes for students finishing Class 12 in 2027."
      />
      <PartnerCollegesSection
        id="ipm"
        className="mt-14"
        track="IPM"
        placement="hub-ipm"
        title="IPM and integrated BBA + MBA application forms 2027"
        intro="Five-year programmes after Class 12. Also preparing for IPMAT or JIPMAT? Track IIM dates on IPM Forms & Deadlines."
      />
      <PartnerCollegesSection
        id="mba"
        className="mt-14"
        track="MBA"
        placement="hub-mba"
        title="MBA and PGDM application forms 2027-29"
        intro="These B-schools accept 2027-29 applications on a rolling basis. Check the exams each one accepts on its form, and apply early in the cycle."
      />

      <div className="mt-14 rounded-2xl border border-slate-800 p-5 text-slate-400">
        <h2 className="text-xl font-bold text-white">More forms and last dates</h2>
        <p className="mt-2">
          See every exam and college deadline on{" "}
          <Link href="/forms-and-deadlines/ipm" className="text-amber-400 underline">IPM Forms &amp; Deadlines</Link>,{" "}
          <Link href="/forms-and-deadlines/cuet" className="text-amber-400 underline">CUET Forms</Link> and{" "}
          <Link href="/forms-and-deadlines/mba" className="text-amber-400 underline">MBA Forms &amp; Deadlines</Link>, or find colleges for your score with the{" "}
          <Link href="/cat-college-predictor" className="text-amber-400 underline">CAT College Predictor</Link>.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-white">Frequently asked questions</h2>
      {FAQS.map((f) => (
        <div key={f.q} className="mt-4">
          <h3 className="font-semibold text-white">{f.q}</h3>
          <p className="text-slate-400">{f.a}</p>
        </div>
      ))}
      <p className="mt-8 text-xs text-slate-500">Dates and codes as listed by IPM Careers on 11 December 2026; Scaler School of Business details from its own site on 25 December 2026. Confirm on each college&apos;s official site before you pay.</p>
    </div>
  )
}
