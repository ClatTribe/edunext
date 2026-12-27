import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { CAT_CUTOFFS } from "../../../../lib/catCutoffs"
import { CAT_PERCENTILES } from "../../../../lib/mbaLinks"
import { slugForCutoffName, TOP_MBA_LIST_LINKS } from "../../../../lib/mbaTopLists"
import { cityLinksForPercentile } from "../../../../lib/catCityPages"
import CatResultShortlist from "../../../../components/CatResultShortlist"
import OpenMbaForms from "../../../../components/OpenMbaForms"
import FBBSPromoCard from '@/components/FBBSPromoCard';
import ScalerPromoCard from '@/components/ScalerPromoCard';
import PartnerCollegesSection from "../../../../components/partners/PartnerCollegesSection"

const SITE = "https://www.getedunext.com"
export const revalidate = 86400
export const dynamicParams = false

export function generateStaticParams() {
  return CAT_PERCENTILES.map((p) => ({ percentile: String(p) }))
}

function parse(raw: string): number | null {
  const n = Number(raw)
  return (CAT_PERCENTILES as readonly number[]).includes(n) ? n : null
}

function lists(p: number) {
  const sorted = [...CAT_CUTOFFS].sort((a, b) => b.cutoff - a.cutoff)
  const safe = sorted.filter((c) => c.cutoff <= p)
  const stretch = sorted.filter((c) => c.cutoff > p && c.cutoff <= p + 3)
  return { safe, stretch }
}

export async function generateMetadata({ params }: { params: Promise<{ percentile: string }> }): Promise<Metadata> {
  const { percentile } = await params
  const p = parse(percentile)
  if (!p) return { title: "MBA colleges by CAT percentile | EduNext" }
  const { safe } = lists(p)
  const title = safe.length
    ? `MBA Colleges Accepting ${p} Percentile in CAT 2026: ${safe.length} Options & Cutoffs`
    : `MBA Colleges for ${p} Percentile in CAT 2026: Cutoffs & Open Forms`
  const description = `Got ${p} percentile in CAT? See ${safe.length || "the closest"} MBA and PGDM colleges whose previous cutoffs fall at or below ${p} percentile, plus stretch options, application last dates and next steps for 2027-29 admissions.`
  const url = `${SITE}/mba-colleges-by-cat-percentile/${p}`
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } }
}

export default async function PercentilePage({ params }: { params: Promise<{ percentile: string }> }) {
  const { percentile } = await params
  const p = parse(percentile)
  if (!p) notFound()
  const { safe, stretch } = lists(p)
  const top = safe.slice(0, 40)
  const cityLinks = cityLinksForPercentile(p)

  const faqs = [
    {
      q: `Which MBA colleges accept ${p} percentile in CAT?`,
      a: safe.length === 0
        ? `No college in EduNext's dataset has a previous-cycle CAT cutoff at or below ${p} percentile. The closest are ${stretch.slice(-4).reverse().map((c) => `${c.name} (${c.cutoff})`).join(", ")}. Many private colleges also take students through other exams, academics and interviews.`
        : `Based on previous-cycle cutoffs, ${safe.length} colleges in EduNext's dataset have a cutoff at or below ${p} percentile, including ${top.slice(0, 4).map((c) => c.name).join(", ")}. Cutoffs change every year, so treat these as indicative.`,
    },
    {
      q: `Is ${p} percentile in CAT good for MBA?`,
      a: p >= 97
        ? `Yes. ${p} percentile clears the published General category overall minimum at every IIM that sets one, and puts you in range for many of the IITs and top private B-schools. Calls from IIM Ahmedabad, Bangalore and Calcutta usually need 99+, and depend on your sectional scores and profile.`
        : p >= 90
        ? `Yes. ${p} percentile puts you in contention for many top private B-schools and some newer IIMs, depending on your profile and sectional scores.`
        : p >= 75
          ? `${p} percentile opens up a wide range of established private B-schools in Delhi NCR, Mumbai, Pune and Bangalore. Apply quickly, since many first rounds have already closed.`
          : `${p} percentile is enough for many private PGDM and MBA programmes. Focus on schools with strong placements for your budget, and consider XAT, CMAT and MAT scores as additional options.`,
    },
    {
      q: "When should I apply to MBA colleges?",
      a: "Now. The CAT 2026 result is out and most B-schools need a separate application form. Many first rounds have closed, and the forms that are still open mostly close in January 2027. Track last dates on EduNext's MBA Forms & Deadlines page.",
    },
  ]
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <nav className="text-xs text-slate-500 mb-4">
        <Link href="/" className="hover:text-amber-400">Home</Link> / <Link href="/forms-and-deadlines/mba" className="hover:text-amber-400">MBA Forms</Link> / {p} percentile
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-white">MBA colleges accepting <span className="text-amber-400">{p} percentile</span> in CAT</h1>
      <p className="mt-4 text-slate-400 max-w-3xl">
        With {p} percentile in CAT 2026, these are the B-schools whose previous admission-cycle cutoffs fall at or below your score.
        We list {safe.length} realistic options and {stretch.length} stretch options just above {p} percentile. Cutoffs shift every year
        and many schools also weigh sectional scores, academics and work experience, so use this as a shortlist, not a guarantee.
      </p>

      <CatResultShortlist key={p} defaultPercentile={p} placement={`percentile-${p}`} className="mt-6" />

      <div className="mt-6 flex flex-wrap gap-2">
        {CAT_PERCENTILES.map((q) => (
          <Link key={q} href={`/mba-colleges-by-cat-percentile/${q}`}
            className={`px-3 py-1.5 rounded-full text-sm border ${q === p ? "bg-amber-400 text-black border-amber-400" : "border-slate-700 hover:border-amber-400"}`}>
            {q} percentile
          </Link>
        ))}
      </div>

      {safe.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-bold text-white">Realistic options at {p} percentile</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-sm">
              <thead className="bg-slate-900 text-slate-400"><tr><th className="text-left p-3">#</th><th className="text-left p-3">College</th><th className="text-right p-3">Indicative cutoff</th></tr></thead>
              <tbody>
                {top.map((c, i) => (
                  <tr key={c.name} className="border-t border-slate-800">
                    <td className="p-3 text-slate-500">{i + 1}</td>
                    <td className="p-3 text-white">
                      {slugForCutoffName(c.name)
                        ? <Link href={`/college/${slugForCutoffName(c.name)}`} className="hover:text-amber-400 hover:underline">{c.name}</Link>
                        : c.name}
                    </td>
                    <td className="p-3 text-right text-amber-400">{c.cutoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {safe.length > top.length && <p className="mt-2 text-xs text-slate-500">Showing the 40 highest-cutoff options at or below {p} percentile, out of {safe.length}.</p>}
        </>
      )}

      {stretch.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-bold text-white">Stretch options (cutoff {p} to {p + 3})</h2>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {stretch.map((c) => (
              <li key={c.name} className="rounded-lg border border-slate-800 p-3"><span className="text-white">{c.name}</span> <span className="text-amber-400 float-right">{c.cutoff}</span></li>
            ))}
          </ul>
        </>
      )}

      {cityLinks.length > 0 && (
        <nav aria-label={`MBA colleges at ${p} percentile by city`} className="mt-10">
          <h2 className="text-2xl font-bold text-white">{p} percentile options by city</h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {cityLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block rounded-full border border-amber-400/60 px-3 py-1.5 text-amber-400 hover:border-amber-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <nav aria-label="Best MBA colleges by city" className="mt-10">
        <h2 className="text-2xl font-bold text-white">Best MBA colleges by city</h2>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          {TOP_MBA_LIST_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block rounded-full border border-slate-700 px-3 py-1.5 hover:border-amber-400">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <OpenMbaForms className="mt-10" />

      <PartnerCollegesSection
        track="MBA"
        placement="cat-percentile"
        className="mt-10"
        title="Partner B-schools accepting 2027-29 applications"
        intro="Rolling admissions with direct application links and fee-discount codes."
      />

      <h2 className="mt-10 text-2xl font-bold text-white">Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q} className="mt-4">
          <h3 className="font-semibold text-white">{f.q}</h3>
          <p className="text-slate-400">{f.a}</p>
        </div>
      ))}
      {/* FBBS Partnership Banner */}
      <FBBSPromoCard />
      <ScalerPromoCard />
      <p className="mt-8 text-xs text-slate-500">Indicative general-category cutoffs from the previous admission cycle, compiled by EduNext. Data current as of October 2026. Verify on each school&apos;s official website before deciding.</p>
    </div>
  )
}
