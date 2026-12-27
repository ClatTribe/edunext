// "MBA colleges in <city> for <p> percentile in CAT". Only the city/percentile pairs
// that pass the data checks in lib/catCityPages.ts are built; every other URL 404s.
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { supabase } from "../../../../../lib/supabase"
import { getMbaFacts, type MbaFacts } from "../../../../../lib/mbaFacts"
import {
  builtPercentiles, cityPercentileParams, cityPercentilePath, getCatCity, nonCatTopSchools, splitAt,
  CAT_CITIES, type CatCity, type CitySchoolRow,
} from "../../../../../lib/catCityPages"
import CatResultShortlist from "../../../../../components/CatResultShortlist"
import OpenMbaForms from "../../../../../components/OpenMbaForms"

const SITE = "https://www.getedunext.com"
export const revalidate = 86400
export const dynamicParams = false

export function generateStaticParams() {
  return cityPercentileParams()
}

function resolve(percentile: string, cityKey: string): { city: CatCity; p: number } | null {
  const city = getCatCity(cityKey)
  const p = Number(percentile)
  if (!city || !builtPercentiles(city).includes(p)) return null
  return { city, p }
}

export async function generateMetadata(
  { params }: { params: Promise<{ percentile: string; city: string }> },
): Promise<Metadata> {
  const { percentile, city: cityKey } = await params
  const r = resolve(percentile, cityKey)
  if (!r) return { title: "MBA colleges by CAT percentile | EduNext" }
  const { city, p } = r
  const { within } = splitAt(city, p)
  const title = `MBA Colleges in ${city.name} for ${p} Percentile in CAT 2026: ${within.length} Options & Cutoffs`
  const description = `With ${p} percentile in CAT, ${within.length} ${city.name} B-schools had a previous-cycle cutoff at or below your score, led by ${within.slice(0, 3).map((s) => s.displayName).join(", ")}. See cutoffs, fees, average packages and what needs a higher score.`
  const url = `${SITE}${cityPercentilePath(city, p)}`
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website" } }
}

/** "INR 12.5 lakh: about 3.1 lakh per term" -> "INR 12.5 lakh" (first money amount only). */
function shortMoney(v: string | undefined): string | undefined {
  if (!v) return undefined
  const m = v.match(/(₹|INR|Rs\.?)\s?[\d.,]+(\s?-\s?(₹|INR|Rs\.?)?\s?[\d.,]+)?\s?(lakhs?|lacs?|L\b|Cr\b|crores?|LPA)?/i)
  return m ? m[0].trim() : v.length > 32 ? `${v.slice(0, 30)}…` : v
}

type Row = CitySchoolRow & { href: string | null; facts: MbaFacts | null }

async function withFacts(rows: CitySchoolRow[]): Promise<Row[]> {
  const slugs = rows.map((r) => r.slug).filter((s): s is string => !!s)
  type MicrositeRow = { slug: string } & Record<string, unknown>
  const { data } = slugs.length
    ? await supabase.from("college_microsites").select("*").in("slug", slugs)
    : { data: [] as MicrositeRow[] }
  const bySlug = new Map<string, MicrositeRow>(((data || []) as MicrositeRow[]).map((c) => [c.slug, c]))
  return rows.map((r) => {
    const college = r.slug ? bySlug.get(r.slug) : undefined
    let facts: MbaFacts | null = null
    try { facts = college ? getMbaFacts(college) : null } catch { facts = null }
    return { ...r, href: college ? `/college/${r.slug}` : null, facts }
  })
}

export default async function CityPercentilePage(
  { params }: { params: Promise<{ percentile: string; city: string }> },
) {
  const { percentile, city: cityKey } = await params
  const r = resolve(percentile, cityKey)
  if (!r) notFound()
  const { city, p } = r
  const { all, within, above } = splitAt(city, p)
  const rows = await withFacts(within)
  const nonCat = nonCatTopSchools(city)
  const otherPs = builtPercentiles(city).filter((q) => q !== p)
  const nextUp = above.slice(0, 3)
  const best = within[0]
  const h1 = `MBA colleges in ${city.name} for ${p} percentile in CAT`

  const faqs = [
    {
      q: `Which MBA colleges in ${city.name} accept ${p} percentile in CAT?`,
      a: `In EduNext's CAT cutoff data, ${within.length === all.length ? `all ${all.length}` : `${within.length} of the ${all.length}`} ${city.name} B-schools had a previous-cycle general-category cutoff at or below ${p} percentile: ${within.map((s) => `${s.displayName} (${s.cutoff})`).join(", ")}. Cutoffs change every year, so treat this as a shortlist.`,
    },
    {
      q: `What is the best MBA college in ${city.name} I can get at ${p} percentile?`,
      a: `By previous cutoff, the most selective ${city.name} school within ${p} percentile is ${best.displayName} (${best.cutoff}).${nextUp.length ? ` The next ones up need a higher score: ${nextUp.map((s) => `${s.displayName} (${s.cutoff})`).join(", ")}.` : ` Every ${city.name} school in our CAT data is within ${p} percentile.`} A cutoff is only the first filter: sectional scores, academics, work experience and the interview also count.`,
    },
    ...(nonCat.length ? [{
      q: `Which top ${city.name} MBA colleges don't use CAT?`,
      a: `${nonCat.map((e) => `${e.name} (${e.exams})`).join(", ")}. They are on our list of the best MBA colleges in ${city.name} but admit through other exams, so a CAT percentile alone won't get you a call.`,
    }] : []),
  ]
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  const crumbLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: `MBA colleges at ${p} percentile`, item: `${SITE}/mba-colleges-by-cat-percentile/${p}` },
      { "@type": "ListItem", position: 3, name: h1, item: `${SITE}${cityPercentilePath(city, p)}` },
    ],
  }
  const listLd = {
    "@context": "https://schema.org", "@type": "ItemList", name: h1,
    itemListElement: rows.map((s, i) => ({
      "@type": "ListItem", position: i + 1, name: s.displayName, ...(s.href ? { url: `${SITE}${s.href}` } : {}),
    })),
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([faqLd, crumbLd, listLd]) }} />
      <nav className="text-xs text-slate-500 mb-4">
        <Link href="/" className="hover:text-amber-400">Home</Link> /{" "}
        <Link href={`/mba-colleges-by-cat-percentile/${p}`} className="hover:text-amber-400">{p} percentile</Link> / {city.name}
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-white">
        MBA colleges in {city.name} for <span className="text-amber-400">{p} percentile</span> in CAT
      </h1>
      <p className="mt-4 text-slate-400 max-w-3xl">
        At {p} percentile, {within.length === all.length ? `all ${all.length}` : `${within.length} of the ${all.length}`} {city.name} B-schools in our CAT cutoff data had a previous-cycle
        cutoff at or below your score. The most selective of them is {best.displayName}, at {best.cutoff}.
        {above.length > 0
          ? ` ${above.length} more ${above.length === 1 ? "needs" : "need"} a higher score, starting with ${above[0].displayName} at ${above[0].cutoff}.`
          : ` Every ${city.name} school in our CAT data is within reach.`}
        {" "}Cutoffs move every year, so use this as a shortlist, not a guarantee.
      </p>

      <CatResultShortlist key={`${p}-${city.key}`} defaultPercentile={p} placement={`percentile-${p}-${city.key}`} className="mt-6" />

      <h2 className="mt-10 text-2xl font-bold text-white">{city.name} B-schools within {p} percentile</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="text-left p-3">#</th>
              <th className="text-left p-3">College</th>
              <th className="text-right p-3">Previous cutoff</th>
              <th className="text-left p-3">Fee</th>
              <th className="text-left p-3">Avg / median package</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s, i) => {
              const fee = shortMoney(s.facts?.fee?.value)
              const pkg = shortMoney(s.facts?.average ?? s.facts?.median)
              return (
                <tr key={s.cutoffKey} className="border-t border-slate-800 align-top">
                  <td className="p-3 text-slate-500">{i + 1}</td>
                  <td className="p-3">
                    {s.href
                      ? <Link href={s.href} className="font-semibold text-white hover:text-amber-400 hover:underline">{s.displayName}</Link>
                      : <span className="font-semibold text-white">{s.displayName}</span>}
                    <div className="text-xs text-slate-500">{s.place}</div>
                    {s.href && (
                      <div className="mt-1 flex gap-3 text-[11px]">
                        <Link href={`${s.href}/cutoff`} className="text-amber-400/80 hover:text-amber-400">Cutoff</Link>
                        <Link href={`${s.href}/placement`} className="text-amber-400/80 hover:text-amber-400">Placements</Link>
                        <Link href={`${s.href}/reviews`} className="text-amber-400/80 hover:text-amber-400">Review</Link>
                      </div>
                    )}
                  </td>
                  <td className="p-3 text-right text-amber-400">{s.cutoff}</td>
                  <td className="p-3 text-slate-300">{fee ?? <span className="text-slate-600">See page</span>}</td>
                  <td className="p-3 text-slate-300">{pkg ?? <span className="text-slate-600">See page</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {above.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-bold text-white">{city.name} schools that need more than {p} percentile</h2>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {above.map((s) => (
              <li key={s.cutoffKey} className="rounded-lg border border-slate-800 p-3">
                <span className="text-white">{s.displayName}</span> <span className="text-amber-400 float-right">{s.cutoff}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {nonCat.length > 0 && (
        <>
          <h2 className="mt-10 text-2xl font-bold text-white">Top {city.name} colleges that don&apos;t admit through CAT</h2>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2">
            {nonCat.map((e) => (
              <li key={e.name} className="rounded-lg border border-slate-800 p-3">
                {e.slug
                  ? <Link href={`/college/${e.slug}`} className="text-white hover:text-amber-400 hover:underline">{e.name}</Link>
                  : <span className="text-white">{e.name}</span>}
                <span className="block text-xs text-slate-500">Admission: {e.exams}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-8 text-slate-400 max-w-3xl">{city.note}</p>

      <nav aria-label={`${city.name} MBA colleges by percentile`} className="mt-10">
        <h2 className="text-2xl font-bold text-white">More for {city.name}</h2>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          <li>
            <Link href={`/best-colleges/${city.topListSlug}`} className="inline-block rounded-full border border-amber-400/60 px-3 py-1.5 text-amber-400 hover:border-amber-400">
              Best MBA colleges in {city.name === "Delhi NCR" ? "Delhi" : city.name}
            </Link>
          </li>
          {otherPs.map((q) => (
            <li key={q}>
              <Link href={cityPercentilePath(city, q)} className="inline-block rounded-full border border-slate-700 px-3 py-1.5 hover:border-amber-400">
                {city.name} at {q} percentile
              </Link>
            </li>
          ))}
          <li>
            <Link href={`/mba-colleges-by-cat-percentile/${p}`} className="inline-block rounded-full border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              All MBA colleges at {p} percentile
            </Link>
          </li>
        </ul>
        <p className="mt-3 text-xs text-slate-500">
          Other cities:{" "}
          {CAT_CITIES.filter((c) => c.key !== city.key).map((c, i, arr) => {
            const q = builtPercentiles(c).filter((x) => x <= p).pop() ?? builtPercentiles(c)[0]
            return (
              <span key={c.key}>
                <Link href={cityPercentilePath(c, q)} className="text-amber-400/80 hover:text-amber-400">{c.name} at {q} percentile</Link>
                {i < arr.length - 1 ? ", " : ""}
              </span>
            )
          })}
        </p>
      </nav>

      <OpenMbaForms className="mt-10" />

      <h2 className="mt-10 text-2xl font-bold text-white">Frequently asked questions</h2>
      {faqs.map((f) => (
        <div key={f.q} className="mt-4">
          <h3 className="font-semibold text-white">{f.q}</h3>
          <p className="text-slate-400">{f.a}</p>
        </div>
      ))}

      <p className="mt-8 text-xs text-slate-500">
        Indicative general-category overall CAT percentiles from the previous admission cycle, compiled by EduNext. Fee and
        package figures are as listed on each college&apos;s EduNext page. Verify on each school&apos;s official website before deciding.
      </p>
    </div>
  )
}
