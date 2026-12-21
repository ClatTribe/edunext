// Server-rendered "<College> review" for B-school /reviews pages: verdict,
// key numbers, pros and cons, who should join, FAQs and sources, plus Article
// and FAQPage JSON-LD. No star ratings: those only come from real reviews.

import Link from "next/link"
import { isManagementCollege } from "../../lib/collegeSeo"
import { getCollege } from "../../lib/collegeData"
import { getMbaFacts } from "../../lib/mbaFacts"
import { getMbaReview, type MbaReview as Review } from "../../lib/mbaReviews"

const SITE = "https://www.getedunext.com"

export async function getReviewFor(slug: string): Promise<Review | null> {
  const college = await getCollege(slug)
  if (!college || !isManagementCollege(slug, college.college_name)) return null
  return getMbaReview(getMbaFacts(college))
}

function List({ items, tone }: { items: string[]; tone: "pro" | "con" | "plain" }) {
  const mark = tone === "pro" ? "+" : tone === "con" ? "−" : "•"
  const color = tone === "pro" ? "text-emerald-400" : tone === "con" ? "text-rose-400" : "text-amber-400"
  return (
    <ul className="space-y-2 text-sm leading-relaxed">
      {items.map((x) => (
        <li key={x} className="flex gap-2">
          <span className={`${color} font-black`} aria-hidden>{mark}</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  )
}

export default async function MbaReview({ slug }: { slug: string }) {
  const r = await getReviewFor(slug)
  if (!r) return null
  const url = `${SITE}/college/${slug}/reviews`
  const reviewed = r.reviewedOn
    ? new Date(r.reviewedOn).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : ""

  const article: Record<string, any> = {
    "@type": "Article",
    "@id": `${url}#review`,
    headline: r.h1,
    description: r.description,
    url,
    about: { "@id": `${SITE}/college/${slug}#org` },
    author: { "@type": "Organization", name: "Edunext", url: SITE },
    publisher: { "@type": "Organization", name: "Edunext", url: SITE },
  }
  if (r.reviewedOn) article.dateModified = r.reviewedOn
  if (r.sources.length) article.citation = r.sources.map((s) => s.url)
  const graph: any[] = [article]
  if (r.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: r.faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
    })
  }

  return (
    <article aria-label={`${r.name} review`} className="space-y-8 text-slate-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />

      {r.disclosure && (
        <p className="text-xs text-slate-500 border-l-2 border-amber-500/40 pl-3">{r.disclosure}</p>
      )}

      <section className="rounded-2xl border border-amber-500/30 bg-[#0F172B] p-6">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 mb-2">{r.verdictLabel}</p>
        <h2 className="text-xl font-bold text-white mb-3">Is {r.name} worth it?</h2>
        <p className="leading-relaxed">{r.verdict}</p>
        {reviewed && <p className="text-xs text-slate-500 mt-3">Reviewed by the Edunext team on {reviewed}, using {r.sources.length} published sources.</p>}
      </section>

      {r.facts.length >= 2 && (
        <section className="rounded-2xl border border-amber-500/15 bg-[#0F172B] p-6">
          <h2 className="text-xl font-bold text-white mb-4">{r.name} review: key numbers</h2>
          <table className="w-full text-sm">
            <tbody>
              {r.facts.map((x) => (
                <tr key={x.label} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="py-2 pr-4 text-left font-semibold text-slate-400 align-top w-1/2">{x.label}</th>
                  <td className="py-2 text-white">{x.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {(r.pros.length > 0 || r.cons.length > 0) && (
        <section className="grid md:grid-cols-2 gap-4">
          {r.pros.length > 0 && (
            <div className="rounded-2xl border border-emerald-500/20 bg-[#0F172B] p-6">
              <h2 className="text-lg font-bold text-white mb-3">{r.name} pros</h2>
              <List items={r.pros} tone="pro" />
            </div>
          )}
          {r.cons.length > 0 && (
            <div className="rounded-2xl border border-rose-500/20 bg-[#0F172B] p-6">
              <h2 className="text-lg font-bold text-white mb-3">{r.name} cons</h2>
              <List items={r.cons} tone="con" />
            </div>
          )}
        </section>
      )}

      {(r.goodFit.length > 0 || r.notFit.length > 0) && (
        <section className="grid md:grid-cols-2 gap-4">
          {r.goodFit.length > 0 && (
            <div className="rounded-2xl border border-white/5 bg-[#0F172B] p-6">
              <h2 className="text-lg font-bold text-white mb-3">Who should join {r.name}</h2>
              <List items={r.goodFit} tone="plain" />
            </div>
          )}
          {r.notFit.length > 0 && (
            <div className="rounded-2xl border border-white/5 bg-[#0F172B] p-6">
              <h2 className="text-lg font-bold text-white mb-3">Who should skip it</h2>
              <List items={r.notFit} tone="plain" />
            </div>
          )}
        </section>
      )}

      {r.sections.map((s) => (
        <section key={s.heading} className="rounded-2xl border border-white/5 bg-[#0F172B] p-6 space-y-3">
          <h2 className="text-xl font-bold text-white">{s.heading}</h2>
          {s.body.map((p) => (
            <p key={p.slice(0, 40)} className="leading-relaxed">{p}</p>
          ))}
        </section>
      ))}

      <nav aria-label={`More on ${r.name}`} className="rounded-2xl border border-white/5 bg-[#0F172B] p-6">
        <h2 className="text-lg font-bold text-white mb-3">Check the details behind this review</h2>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
          <li><Link href={`/college/${slug}/placement`} className="text-amber-400 hover:underline">{r.name} placements</Link></li>
          <li><Link href={`/college/${slug}/course-and-fees`} className="text-amber-400 hover:underline">{r.name} fees</Link></li>
          <li><Link href={`/college/${slug}/admission`} className="text-amber-400 hover:underline">{r.name} admission 2027</Link></li>
          <li><Link href={`/college/${slug}/cutoff`} className="text-amber-400 hover:underline">{r.name} cutoff</Link></li>
        </ul>
      </nav>

      {r.faqs.length > 0 && (
        <section className="rounded-2xl border border-amber-500/15 bg-[#0F172B] p-6">
          <h2 className="text-xl font-bold text-white mb-4">{r.name} review: FAQs</h2>
          <div className="space-y-4">
            {r.faqs.map((x) => (
              <div key={x.q}>
                <h3 className="font-semibold text-amber-400">{x.q}</h3>
                <p className="text-sm leading-relaxed mt-1">{x.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {r.sources.length > 0 && (
        <section className="rounded-2xl border border-white/5 bg-[#0F172B] p-6">
          <h2 className="text-lg font-bold text-white mb-3">Sources</h2>
          <ol className="list-decimal pl-5 space-y-1 text-sm">
            {r.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener nofollow" className="text-slate-300 hover:text-amber-400 underline">{s.label}</a></li>
            ))}
          </ol>
        </section>
      )}
    </article>
  )
}
