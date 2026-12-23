// Server-rendered MBA hub on the homepage: plain <a> links to the MBA tools,
// exam-wise and city-wise college lists and top B-schools, so Google sees the
// MBA cluster as the core of the site.
import Link from "next/link"
import CatResultShortlist from "../CatResultShortlist"
import PartnerCollegesSection from "../partners/PartnerCollegesSection"
import { CAT_PERCENTILES, MBA_BLOGS, MBA_CITY_HUBS, MBA_EXAM_HUBS, MBA_HUBS, TOP_BSCHOOLS, type NavLink } from "../../lib/mbaLinks"

const linkClass =
  "block rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-slate-300 hover:border-[#F59E0B]/40 hover:text-[#F59E0B] transition-colors"

function LinkGrid({ links, cols = "sm:grid-cols-2 lg:grid-cols-3" }: { links: NavLink[]; cols?: string }) {
  return (
    <ul className={`grid grid-cols-1 ${cols} gap-3`}>
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className={linkClass}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export const HOME_FAQS = [
  {
    q: "Which exams are accepted for MBA admission in India?",
    a: "CAT is accepted by all IIMs and most top B-schools. XAT is used by XLRI and over 150 other institutes, CMAT by AICTE-approved colleges, and NMAT, SNAP and MAT by specific schools. EduNext lists the exams each college accepts on its college page.",
  },
  {
    q: "What CAT percentile do I need for a good MBA college?",
    a: "Older IIMs usually need 95 to 99+ percentile, newer IIMs and top private B-schools 85 to 95, and many established private colleges 70 to 85. Use the MBA colleges by CAT percentile pages to see options for your score.",
  },
  {
    q: "How do I choose between MBA colleges?",
    a: "Compare the exam cutoff, total fees, average and median placement package, batch size and location. EduNext shows cutoffs, fees and placement data for each B-school on one page.",
  },
]

export default function MbaHomeSection() {
  return (
    <section className="py-16 px-4 sm:px-8" style={{ backgroundColor: "#050818" }} aria-labelledby="mba-hub-heading">
      <div className="max-w-[1440px] mx-auto">
        <h2 id="mba-hub-heading" className="text-3xl md:text-5xl font-extrabold text-white text-center">
          MBA colleges in India: CAT, XAT and CMAT
        </h2>
        <p className="mt-4 text-center text-slate-400 max-w-3xl mx-auto">
          Cutoffs, fees, placements and admission dates for IIMs and top B-schools, with tools to predict your CAT
          percentile, your chances of a call and the colleges that fit your score for the 2027-29 batch.
        </p>

        <CatResultShortlist placement="home" className="mt-10" />

        <div className="mt-12 grid gap-12">
          <PartnerCollegesSection
            track="MBA"
            placement="home-mba"
            title="MBA and PGDM applications open for 2027"
            intro="Apply directly to our partner B-schools, with application-fee discount codes where available."
          />

          <div>
            <PartnerCollegesSection
              track={["BBA", "IPM"]}
              placement="home-bba-ipm"
              limit={6}
              title="BBA and IPM (integrated BBA + MBA) applications open"
              intro="For Class 12 students: undergraduate and five-year management programmes accepting 2027 applications."
            />
            <Link href="/application-forms-2027" className="mt-4 inline-block text-sm font-semibold text-[#F59E0B] hover:underline">
              See all BBA, IPM and MBA application forms 2027 →
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">CAT, XAT and CMAT tools</h3>
            <LinkGrid links={MBA_HUBS} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">MBA colleges by exam</h3>
            <LinkGrid links={MBA_EXAM_HUBS} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">MBA colleges by CAT percentile</h3>
            <LinkGrid
              cols="grid-cols-3 sm:grid-cols-4 lg:grid-cols-6"
              links={CAT_PERCENTILES.map((p) => ({ href: `/mba-colleges-by-cat-percentile/${p}`, label: `${p} percentile` }))}
            />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">Top B-schools</h3>
            <LinkGrid links={TOP_BSCHOOLS} cols="sm:grid-cols-3 lg:grid-cols-6" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">MBA colleges by city</h3>
            <LinkGrid links={MBA_CITY_HUBS} cols="sm:grid-cols-3 lg:grid-cols-5" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">MBA guides</h3>
            <LinkGrid links={MBA_BLOGS} />
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">MBA admission FAQs</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {HOME_FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
                  <h4 className="font-semibold text-white">{f.q}</h4>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
