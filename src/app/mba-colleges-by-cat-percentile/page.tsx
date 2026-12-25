import Link from "next/link"
import type { Metadata } from "next"
import FBBSPromoCard from "@/components/FBBSPromoCard"
import ScalerPromoCard from "@/components/ScalerPromoCard"
import CatResultShortlist from "../../../components/CatResultShortlist"
import OpenMbaForms from "../../../components/OpenMbaForms"
import { CAT_RESULT } from "../../../lib/catResult2026"
import { CAT_PERCENTILES, MBA_EXAM_HUBS, MBA_HUBS } from "../../../lib/mbaLinks"

const URL = "https://www.getedunext.com/mba-colleges-by-cat-percentile"
const title = "CAT 2026 Result Out: MBA Colleges by Percentile (50 to 99) & Open Forms"
const description =
  "CAT 2026 results are out. Enter your percentile to see the IIMs and MBA colleges that fit your score, from 50 to 99 percentile, and the 2027-29 forms you can still fill."

// Rebuilt daily so forms that have closed drop off the list.
export const revalidate = 86400

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: URL },
  openGraph: { title, description, url: URL, type: "website" },
}

export default function PercentileIndex() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <nav className="text-xs text-slate-500 mb-4">
        <Link href="/" className="hover:text-amber-400">Home</Link> / MBA colleges by CAT percentile
      </nav>
      <h1 className="text-3xl md:text-4xl font-bold text-white">CAT 2026 result: MBA colleges by percentile</h1>
      <p className="mt-4 text-slate-400 max-w-3xl">
        The CAT 2026 result was declared on {CAT_RESULT.declaredOn}. {CAT_RESULT.appeared} candidates took the exam and{" "}
        {CAT_RESULT.hundredPercentilers} scored 100 percentile. Your scorecard is at{" "}
        <a href="https://iimcat.ac.in" target="_blank" rel="noopener" className="text-amber-400 underline">iimcat.ac.in</a>.
        Use your overall percentile below to see where you can apply.
      </p>
      <CatResultShortlist placement="percentile-hub" className="mt-8" />
      <OpenMbaForms className="mt-12" />
      <h2 className="mt-12 text-2xl font-bold text-white">College lists by percentile</h2>
      <p className="mt-2 text-slate-400 max-w-3xl">
        Each page lists the B-schools whose previous admission-cycle cutoffs fall at or below that score, plus stretch options just above it.
      </p>
      <ul className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-3">
        {CAT_PERCENTILES.map((p) => (
          <li key={p}>
            <Link
              href={`/mba-colleges-by-cat-percentile/${p}`}
              className="block rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 text-center font-semibold text-white hover:border-amber-400/50 hover:text-amber-400"
            >
              {p} percentile
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-12 text-xl font-bold text-white">More MBA tools and lists</h2>
      <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm">
        {[...MBA_HUBS.filter((l) => l.href !== "/mba-colleges-by-cat-percentile"), ...MBA_EXAM_HUBS].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-slate-300 hover:text-amber-400">{l.label}</Link>
          </li>
        ))}
      </ul>
      <div className="mt-12">
        <FBBSPromoCard />
        <ScalerPromoCard />
      </div>
    </div>
  )
}
