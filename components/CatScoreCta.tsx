// CAT call-to-action on MBA pages. Since the CAT 2026 result (23 Dec 2026) it
// points to our own percentile shortlist, because students no longer need to
// estimate a score from the response sheet. For the next CAT cycle, point it back
// to the IPM Careers score calculator with catCalculatorUrl() and rel="nofollow".
// Plain markup (no hooks), so it works in server and client components.
import Link from "next/link"
import { SHORTLIST_PATH } from "../lib/catResult2026"

export const CAT_SCORE_CALCULATOR_URL = "https://register.ipmcareer.com/cat-score-calculator"

export function catCalculatorUrl(placement: string): string {
  const q = new URLSearchParams({
    utm_source: "getedunext",
    utm_medium: "referral",
    utm_campaign: "cat_score_calculator",
    utm_content: placement,
  })
  return `${CAT_SCORE_CALCULATOR_URL}?${q.toString()}`
}

export default function CatScoreCta({
  placement,
  variant = "banner",
  className = "",
}: {
  /** Where the CTA sits, e.g. "bschool-cutoff" or "blog-top". */
  placement: string
  variant?: "banner" | "inline"
  className?: string
}) {
  const href = `${SHORTLIST_PATH}#shortlist`

  if (variant === "inline") {
    return (
      <p className={`text-sm text-slate-300 ${className}`}>
        <span className="font-semibold text-white">CAT 2026 result is out: </span>
        <Link href={href} data-placement={placement} className="text-amber-400 underline font-semibold">
          see the colleges and open forms for your percentile
        </Link>
      </p>
    )
  }

  return (
    <aside
      aria-label="CAT 2026 result: find colleges for your percentile"
      className={`rounded-2xl border border-amber-400/40 bg-gradient-to-r from-amber-500/10 via-amber-400/5 to-transparent p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 ${className}`}
    >
      <div className="flex-1 space-y-1">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-400">CAT 2026 result is out</p>
        <p className="text-lg sm:text-xl font-bold text-white">Which MBA colleges can you get with your percentile?</p>
        <p className="text-sm text-slate-400">
          Enter your CAT 2026 percentile to see the IIMs and B-schools that fit it, and the forms you can still fill.
        </p>
      </div>
      <Link
        href={href}
        data-placement={placement}
        className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-5 py-3 text-sm font-black uppercase tracking-wider text-[#050818] hover:bg-amber-400 transition-colors whitespace-nowrap"
      >
        See my colleges →
      </Link>
    </aside>
  )
}
