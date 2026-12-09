// A small, honest "which year is this data / when was it updated" line.
// Titles say "2026"; when the tables are from an earlier cycle this tells the
// reader so, instead of implying the numbers are this year's.
import { latestDataYear } from "../../lib/collegeIndexing"

export default function DataFreshness({
  data,
  updatedAt,
  label,
}: {
  data: unknown
  updatedAt?: string | null
  label: string
}) {
  const year = latestDataYear(data)
  const updated = updatedAt ? new Date(updatedAt) : null
  const updatedText =
    updated && !isNaN(updated.getTime())
      ? updated.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
      : null
  if (!year && !updatedText) return null

  const currentYear = new Date().getFullYear()
  return (
    <p className="text-xs text-slate-400 border border-white/10 rounded-lg px-3 py-2">
      {year ? (
        <>
          Latest {label} on this page: <span className="text-slate-200 font-semibold">{year}</span>
          {year < currentYear ? ` (${currentYear} figures will be added once officially released)` : ""}.
        </>
      ) : null}
      {updatedText ? <> Last updated {updatedText}.</> : null}
      {" "}Always confirm on the official college or counselling website before applying.
    </p>
  )
}
