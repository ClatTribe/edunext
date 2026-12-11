// Apply box at the top of a partner college's own /college/<slug> pages.
// Renders nothing for colleges without a partnership.
import { PARTNER_DISCLOSURE, partnersForCollegeName } from "../../lib/partnerColleges"
import PartnerApplyButton, { CopyCode } from "./PartnerApplyButton"

export default function PartnerApplyCta({ collegeName }: { collegeName: string | null | undefined }) {
  const list = partnersForCollegeName(collegeName)
  if (!list.length) return null
  return (
    <div className="mb-6 rounded-2xl border border-amber-400/40 bg-amber-400/[0.06] p-5">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-300">
          EduNext Partner
        </span>
        <span className="text-sm font-semibold text-white">Applications for 2027 are open</span>
      </div>
      <ul className="mt-3 grid gap-3">
        {list.map((p) => (
          <li key={p.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm">
              <p className="font-semibold text-white">{p.name}: {p.programme}</p>
              {p.coupon && (
                <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  Use code <CopyCode code={p.coupon.code} />
                  {p.coupon.benefit && <span className="text-slate-400">{p.coupon.benefit}</span>}
                </p>
              )}
              {p.lastDate && <p className="mt-1 text-xs text-slate-400">Last date: {p.lastDate}</p>}
              {p.tip && <p className="mt-1 text-xs text-slate-400">{p.tip}</p>}
            </div>
            <PartnerApplyButton
              id={p.id}
              href={p.applyUrl}
              coupon={p.coupon?.code}
              placement="college-page"
              label={p.status === "soon" ? "Visit application portal" : "Apply now"}
              className="shrink-0"
            />
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-slate-500">{PARTNER_DISCLOSURE}</p>
    </div>
  )
}
