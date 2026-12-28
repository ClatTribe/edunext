// Partner colleges block: a "Partner" labelled card for each college with the
// exact apply link and coupon code. Works in server and client components.
import { PARTNER_DISCLOSURE, partnersFor, type PartnerCollege, type PartnerTrack } from "../../lib/partnerColleges"
import PartnerApplyButton, { CopyCode } from "./PartnerApplyButton"

export function PartnerCard({ p, placement }: { p: PartnerCollege; placement: string }) {
  return (
    <li className="flex flex-col rounded-2xl border border-amber-400/25 bg-[#0F172B] p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-white leading-snug">{p.name}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{p.city}</p>
        </div>
        <span className="shrink-0 rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-300">
          Partner
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-300">{p.programme}</p>
      {p.exams && <p className="mt-1 text-xs text-slate-400">Admission via: {p.exams}</p>}
      {p.lastDate && <p className="mt-1 text-xs text-slate-400">Last date: {p.lastDate}</p>}
      {p.status === "soon" && <p className="mt-1 text-xs text-slate-400">Applications opening soon</p>}
      {p.coupon && (
        <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-300">
          <span>Code</span>
          <CopyCode code={p.coupon.code} />
          {p.coupon.benefit && <span className="text-slate-400">{p.coupon.benefit}</span>}
        </p>
      )}
      <div className="mt-auto pt-4">
        <PartnerApplyButton
          id={p.id}
          href={p.applyUrl}
          coupon={p.coupon?.code}
          placement={placement}
          label={p.status === "soon" ? "Visit application portal" : "Apply now"}
          className="w-full"
        />
        {p.tip && <p className="mt-2 text-[11px] text-slate-500">{p.tip}</p>}
      </div>
    </li>
  )
}

export default function PartnerCollegesSection({
  track,
  title,
  intro,
  placement,
  limit,
  id,
  className = "",
  colleges,
  exclude = [],
}: {
  track: PartnerTrack | PartnerTrack[]
  title: string
  intro?: string
  placement: string
  limit?: number
  id?: string
  className?: string
  /** Show exactly these colleges instead of everyone in `track`. */
  colleges?: PartnerCollege[]
  /** Partner ids already shown elsewhere on the page. */
  exclude?: string[]
}) {
  const list = (colleges ?? partnersFor(track)).filter((p) => !exclude.includes(p.id)).slice(0, limit)
  if (!list.length) return null
  return (
    <section id={id} className={"scroll-mt-24 " + className} aria-label={title}>
      <h2 className="text-2xl md:text-3xl font-extrabold text-white">{title}</h2>
      {intro && <p className="mt-2 text-slate-400 max-w-3xl">{intro}</p>}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <PartnerCard key={p.id} p={p} placement={placement} />
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500 max-w-4xl">{PARTNER_DISCLOSURE}</p>
    </section>
  )
}
