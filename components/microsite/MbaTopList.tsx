// Server-rendered "Best MBA colleges in <city>" table for /best-colleges MBA pages.
// Order and NIRF/exam data come from lib/mbaTopLists.ts; fee and placement figures
// are read from each college's own microsite so they match its EduNext page.

import Link from "next/link"
import { supabase } from "../../lib/supabase"
import { getMbaFacts, type MbaFacts } from "../../lib/mbaFacts"
import { partnersForCollegeName } from "../../lib/partnerColleges"
import {
  NIRF_SOURCE_URL, NIRF_YEAR, catCutoffFor, topListMethod, type TopMbaList, type TopMbaEntry,
} from "../../lib/mbaTopLists"

const borderColor = "rgba(245, 158, 11, 0.15)"

export interface TopMbaRow {
  entry: TopMbaEntry
  /** Set only when the microsite exists, so we never link to a 404. */
  href: string | null
  facts: MbaFacts | null
  partner: boolean
}

export async function getTopMbaRows(list: TopMbaList): Promise<TopMbaRow[]> {
  const slugs = list.entries.map((e) => e.slug).filter((s): s is string => !!s)
  type MicrositeRow = { slug: string } & Record<string, unknown>
  const { data } = slugs.length
    ? await supabase.from("college_microsites").select("*").in("slug", slugs)
    : { data: [] as MicrositeRow[] }
  const bySlug = new Map<string, MicrositeRow>(((data || []) as MicrositeRow[]).map((c) => [c.slug, c]))
  return list.entries.map((entry) => {
    const college = entry.slug ? bySlug.get(entry.slug) : undefined
    let facts: MbaFacts | null = null
    try { facts = college ? getMbaFacts(college) : null } catch { facts = null }
    return {
      entry,
      href: college ? `/college/${entry.slug}` : null,
      facts,
      partner: partnersForCollegeName(entry.name).length > 0,
    }
  })
}

/** "About INR 2.60 lakh: INR 65,075 per semester x 4" -> "INR 2.60 lakh" (first money amount only). */
function shortMoney(v: string | undefined): string | undefined {
  if (!v) return undefined
  const m = v.match(/(₹|INR|Rs\.?)\s?[\d.,]+(\s?-\s?(₹|INR|Rs\.?)?\s?[\d.,]+)?\s?(lakhs?|lacs?|L\b|Cr\b|crores?|LPA)?/i)
  return m ? m[0].trim() : v.length > 32 ? `${v.slice(0, 30)}…` : v
}

function nirfCell(e: TopMbaEntry) {
  if (e.nirf) return <span className="font-black text-white">#{e.nirf}</span>
  return <span className="text-xs text-slate-500">{e.nirfNote ?? "Not ranked"}</span>
}

export default function MbaTopList({ rows, heading }: { rows: TopMbaRow[]; heading: string }) {
  return (
    <section aria-labelledby="top-mba-heading" className="mb-12">
      <div className="flex items-center gap-2 mb-5">
        <div className="h-[1.5px] w-6 bg-amber-500" />
        <h2 id="top-mba-heading" className="text-base font-black text-white uppercase tracking-tight">{heading}</h2>
      </div>

      <div className="overflow-x-auto rounded-2xl border bg-[#0F172B]" style={{ borderColor }}>
        <table className="w-full min-w-[760px] text-left text-sm">
          <caption className="sr-only">{heading}</caption>
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              <th scope="col" className="px-4 py-3 w-10">#</th>
              <th scope="col" className="px-4 py-3">College</th>
              <th scope="col" className="px-4 py-3">NIRF {NIRF_YEAR}</th>
              <th scope="col" className="px-4 py-3">Exams</th>
              <th scope="col" className="px-4 py-3">CAT cutoff*</th>
              <th scope="col" className="px-4 py-3">Fee</th>
              <th scope="col" className="px-4 py-3">Avg / median package</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ entry: e, href, facts, partner }, i) => {
              const cut = catCutoffFor(e)
              const pkg = shortMoney(facts?.average ?? facts?.median)
              const fee = shortMoney(facts?.fee?.value)
              return (
                <tr key={e.name} className="border-b border-white/5 last:border-0 align-top">
                  <td className="px-4 py-4 font-black text-amber-500">{i + 1}</td>
                  <td className="px-4 py-4">
                    {href ? (
                      <Link href={href} className="font-bold text-white hover:text-amber-400">{e.name}</Link>
                    ) : (
                      <span className="font-bold text-white">{e.name}</span>
                    )}
                    <div className="mt-0.5 text-xs text-slate-500">
                      {e.place} · {e.kind}
                      {partner && <span className="ml-2 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-400">EduNext partner</span>}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{e.note}</p>
                    {href && (
                      <div className="mt-1 flex gap-3 text-[11px]">
                        <Link href={`${href}/cutoff`} className="text-amber-400/80 hover:text-amber-400">Cutoff</Link>
                        <Link href={`${href}/placement`} className="text-amber-400/80 hover:text-amber-400">Placements</Link>
                        <Link href={`${href}/reviews`} className="text-amber-400/80 hover:text-amber-400">Review</Link>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-4">{nirfCell(e)}</td>
                  <td className="px-4 py-4 text-slate-300">{e.exams}</td>
                  <td className="px-4 py-4 text-slate-300">{cut !== null ? `${cut}` : <span className="text-slate-600">–</span>}</td>
                  <td className="px-4 py-4 text-slate-300">{fee ?? <span className="text-slate-600">See page</span>}</td>
                  <td className="px-4 py-4 text-slate-300">{pkg ?? <span className="text-slate-600">See page</span>}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 rounded-2xl border bg-[#0F172B] p-5 text-xs leading-relaxed text-slate-400" style={{ borderColor }}>
        <h3 className="mb-2 text-[11px] font-bold uppercase tracking-widest text-amber-500">How we ordered this list</h3>
        <ul className="list-disc space-y-1 pl-4">
          {topListMethod().map((m) => <li key={m}>{m}</li>)}
        </ul>
        <p className="mt-2">
          *General-category overall CAT percentile from the previous admission cycle (our CAT college predictor data); final cutoffs vary by category and year. Fee and package figures are as listed on each college&apos;s EduNext page. NIRF source:{" "}
          <a href={NIRF_SOURCE_URL} target="_blank" rel="noopener nofollow" className="text-amber-400 hover:underline">NIRF India Rankings {NIRF_YEAR}, Management</a>.
        </p>
      </div>
    </section>
  )
}
