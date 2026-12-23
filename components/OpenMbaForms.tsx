// MBA forms that are still open after the CAT 2026 result, with last dates.
// Closed forms drop off on the next daily rebuild of the page.
import Link from "next/link"
import { CAT_RESULT, openForms } from "../lib/catResult2026"

export default function OpenMbaForms({ className = "" }: { className?: string }) {
  const forms = openForms()
  if (!forms.length) return null
  return (
    <section className={className} aria-labelledby="open-mba-forms">
      <h2 id="open-mba-forms" className="text-2xl font-bold text-white">MBA forms still open after the CAT 2026 result</h2>
      <p className="mt-2 max-w-3xl text-slate-400">
        Most B-schools need their own application form as well as your CAT score. These have a published last date that has not passed.
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full text-sm">
          <thead className="bg-slate-900 text-slate-400">
            <tr>
              <th className="p-3 text-left">College</th>
              <th className="p-3 text-left">Last date</th>
              <th className="p-3 text-right">Previous cutoff</th>
              <th className="p-3 text-right">Form</th>
            </tr>
          </thead>
          <tbody>
            {forms.map((f) => (
              <tr key={f.name} className="border-t border-slate-800">
                <td className="p-3 text-white">{f.name}</td>
                <td className="whitespace-nowrap p-3 text-slate-300">{f.lastDate}</td>
                <td className="p-3 text-right text-amber-400">{f.cutoff ?? "-"}</td>
                <td className="p-3 text-right">
                  <a href={f.link} target="_blank" rel="noopener" className="text-amber-400 underline">Apply</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Checked on {CAT_RESULT.formsCheckedOn}. Confirm the date on the college&apos;s own site before you apply. More forms are on the{" "}
        <Link href="/forms-and-deadlines/mba" className="text-amber-400 underline">MBA forms page</Link>.
      </p>
    </section>
  )
}
