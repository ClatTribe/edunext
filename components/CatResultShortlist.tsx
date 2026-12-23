"use client"
// "Colleges for my CAT percentile": shows the shortlist straight away, then
// offers a counsellor call. Leads go to microsite_form with course "MBA", so
// they appear with the rest of the MBA leads; the score and category are in
// page_source.
import Link from "next/link"
import { useState } from "react"
import { shortlistFor, type Shortlist } from "../lib/catResult2026"
import { IIM_CATEGORIES, type IimCategory } from "../lib/iimCutoffs"
import { supabase } from "../lib/supabase"

const LEAD_SOURCE = "CAT 2026 result shortlist"

const input =
  "mt-1 w-full rounded-lg border border-white/15 bg-[#0a0a0f] px-3 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
const button =
  "rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-[#050818] transition-colors hover:bg-amber-400 disabled:opacity-60"

/** Accepts "98765 43210", "+91 9876543210" and "09876543210"; returns 10 digits or null. */
function cleanPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "")
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

export default function CatResultShortlist({ placement, className = "" }: { placement: string; className?: string }) {
  const [percentile, setPercentile] = useState("")
  const [category, setCategory] = useState<IimCategory>("General")
  const [scoreError, setScoreError] = useState("")
  const [result, setResult] = useState<{ score: number; category: IimCategory; list: Shortlist } | null>(null)

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [leadError, setLeadError] = useState("")
  const [leadState, setLeadState] = useState<"idle" | "saving" | "done">("idle")

  function showShortlist(e: React.FormEvent) {
    e.preventDefault()
    const score = Number(percentile)
    if (!percentile.trim() || !(score >= 0 && score <= 100)) {
      setScoreError("Enter your overall percentile, between 0 and 100.")
      return
    }
    setScoreError("")
    setResult({ score, category, list: shortlistFor(score, category) })
    window.gtag?.("event", "cat_shortlist_view", { placement })
  }

  async function requestCall(e: React.FormEvent) {
    e.preventDefault()
    if (!result) return
    const contact = cleanPhone(phone)
    if (name.trim().length < 2 || !contact) {
      setLeadError(!contact ? "Enter a valid 10-digit mobile number." : "Enter your name.")
      return
    }
    setLeadError("")
    setLeadState("saving")
    const { error } = await supabase.from("microsite_form").insert([
      {
        college_name: LEAD_SOURCE,
        page_source: `${window.location.pathname} | ${placement} | CAT ${result.score} percentile | ${result.category}`,
        name: name.trim(),
        contact_number: contact,
        course: "MBA",
      },
    ])
    if (error) {
      setLeadState("idle")
      setLeadError("We could not save your details. Please try again.")
      return
    }
    setLeadState("done")
    window.gtag?.("event", "generate_lead", { placement, lead_source: LEAD_SOURCE })
  }

  const list = result?.list
  return (
    <section
      id="shortlist"
      aria-label="Find colleges for your CAT 2026 percentile"
      className={`scroll-mt-24 rounded-2xl border border-amber-400/40 bg-[#0F172B] p-5 sm:p-7 ${className}`}
    >
      <h2 className="text-xl font-bold text-white sm:text-2xl">Which MBA colleges can you get with your CAT 2026 score?</h2>
      <p className="mt-1 text-sm text-slate-400">Enter your overall percentile. The list is free and needs no sign-up.</p>

      <form onSubmit={showShortlist} noValidate className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-sm text-slate-300">
          Overall percentile
          <input
            className={input}
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="0.01"
            placeholder="e.g. 87.45"
            value={percentile}
            onChange={(e) => setPercentile(e.target.value)}
          />
        </label>
        <label className="text-sm text-slate-300">
          Category
          <select className={input} value={category} onChange={(e) => setCategory(e.target.value as IimCategory)}>
            {IIM_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <button type="submit" className={button}>Show my colleges</button>
      </form>
      {scoreError && <p role="alert" className="mt-2 text-sm text-red-400">{scoreError}</p>}

      {result && list && (
        <div className="mt-6 border-t border-white/10 pt-6" aria-live="polite">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-bold text-white">
                {list.iims.length
                  ? `You meet the overall minimum at ${list.iims.length} ${list.iims.length === 1 ? "IIM" : "IIMs"}`
                  : "Below the published IIM overall minimums"}
              </h3>
              {list.iims.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-2 text-sm">
                  {list.iims.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/college/${i.slug}/cutoff`} className="block rounded-full border border-white/15 px-3 py-1 text-slate-200 hover:border-amber-400">
                        {i.name.replace("IIM ", "")} <span className="text-slate-500">{i.minimum}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-2 text-xs text-slate-500">
                {result.category} category minimums. Sectional cutoffs also apply, and interview calls usually need a higher score.{" "}
                <Link href="/iim-cutoff" className="text-amber-400 underline">See all IIM cutoffs</Link>
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white">
                {list.schools.length
                  ? `${list.schools.length} other ${list.schools.length === 1 ? "B-school" : "B-schools"} at or below your score`
                  : list.stretch.length
                    ? "B-schools just above your score"
                    : "No CAT cutoffs on our list match this score"}
              </h3>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {(list.schools.length ? list.schools : list.stretch).slice(0, 6).map((s) => (
                  <li key={s.name} className="flex justify-between gap-3">
                    <span>{s.name}</span>
                    <span className="text-amber-400">{s.cutoff}</span>
                  </li>
                ))}
              </ul>
              {list.page && (
                <Link href={`/mba-colleges-by-cat-percentile/${list.page}`} className="mt-2 inline-block text-sm text-amber-400 underline">
                  See the full {list.page} percentile list
                </Link>
              )}
              <p className="mt-2 text-xs text-slate-500">General category cutoffs from the previous admission cycle.</p>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-300">
            Our partner B-schools are also taking 2027 applications, some with a fee discount code.{" "}
            <Link href="/application-forms-2027" className="text-amber-400 underline">See partner colleges</Link>
          </p>

          {list.forms.length > 0 && (
            <div className="mt-6">
              <h3 className="font-bold text-white">Forms you can still fill</h3>
              <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
                {list.forms.map((f) => (
                  <li key={f.name} className="rounded-lg border border-white/10 px-3 py-2">
                    <a href={f.link} target="_blank" rel="noopener" className="font-semibold text-slate-200 hover:text-amber-400">{f.name}</a>
                    <span className="block text-xs text-slate-400">Last date: {f.lastDate}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4">
            {leadState === "done" ? (
              <p role="status" className="font-semibold text-emerald-400">
                Thank you. A counsellor will call you about colleges for {result.score} percentile.
              </p>
            ) : (
              <form onSubmit={requestCall} noValidate>
                <h3 className="font-bold text-white">Want help choosing where to apply?</h3>
                <p className="mt-1 text-sm text-slate-400">Get a free call from an EduNext counsellor about your score, budget and city.</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                  <label className="text-sm text-slate-300">
                    Name
                    <input className={input} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                  </label>
                  <label className="text-sm text-slate-300">
                    Mobile number
                    <input className={input} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </label>
                  <button type="submit" disabled={leadState === "saving"} className={button}>
                    {leadState === "saving" ? "Saving..." : "Request a free call"}
                  </button>
                </div>
                {leadError && <p role="alert" className="mt-2 text-sm text-red-400">{leadError}</p>}
                <p className="mt-2 text-xs text-slate-500">
                  By submitting, you agree to be contacted by EduNext about MBA admissions. We may earn a fee if you join a partner college.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
