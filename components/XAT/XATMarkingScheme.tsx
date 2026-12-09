import Link from "next/link";
import { XAT_FREE_SKIPS, XAT_SKIP_PENALTY, XAT_WRONG_PENALTY, xatPart1Score } from "../../lib/xatScoring";
import { XAT_FAQS, XAT_HOWTO_STEPS } from "./xatSeoContent";

const accentColor = "#F59E0B";
const secondaryBg = "#0F172B";
const borderColor = "rgba(245, 158, 11, 0.15)";

// Worked example: 75 Part 1 questions, 40 right, 15 wrong, 20 left.
const EX = { correct: 40, wrong: 15, skipped: 20 };
const exRaw = EX.correct - EX.wrong * XAT_WRONG_PENALTY;
const exPenalty = Math.max(0, EX.skipped - XAT_FREE_SKIPS) * XAT_SKIP_PENALTY;
const exFinal = xatPart1Score([EX]);
const exOldRule = Math.round((exRaw - Math.max(0, EX.skipped - 8) * XAT_SKIP_PENALTY) * 100) / 100;

const related = [
  { href: "/college/xlri-jamshedpur", label: "XLRI Jamshedpur" },
  { href: "/college/ximb", label: "XIM Bhubaneswar" },
  { href: "/blogs/xat-response-sheet-2026-download-link-calculate-score", label: "XAT response sheet: download and calculate score" },
  { href: "/forms-and-deadlines/mba", label: "MBA application forms 2027 and last dates" },
  { href: "/best-colleges/mba-colleges", label: "Best MBA colleges in India" },
  { href: "/cat-percentile-predictor", label: "CAT percentile predictor" },
];

function Card({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-2xl p-6 shadow-xl" style={{ backgroundColor: secondaryBg, border: `1px solid ${borderColor}` }}>
      {children}
    </section>
  );
}

export default function XATMarkingScheme() {
  return (
    <div className="mt-10 space-y-6 text-slate-300 text-sm sm:text-base leading-relaxed">
      <Card>
        <h2 className="text-2xl font-bold text-white mb-3">XAT 2027 marking scheme</h2>
        <p className="mb-4">
          XAT 2027 changes one rule: you can now leave <strong className="text-white">{XAT_FREE_SKIPS} questions</strong> unanswered
          in Part 1 without penalty, up from 8 in XAT 2026. Everything else stays the same. This calculator applies the new rule
          automatically.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="text-slate-400 border-b border-slate-700">
                <th className="py-2 pr-4">Response</th>
                <th className="py-2 pr-4">Part 1 (VALR, DM, QA &amp; DI)</th>
                <th className="py-2">Part 2 (General Knowledge)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-4 text-white">Correct answer</td>
                <td className="py-2 pr-4 text-green-400">+1</td>
                <td className="py-2 text-green-400">+1</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-4 text-white">Wrong answer</td>
                <td className="py-2 pr-4 text-red-400">&minus;{XAT_WRONG_PENALTY}</td>
                <td className="py-2">0 (no negative marking)</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 pr-4 text-white">Unattempted, first {XAT_FREE_SKIPS}</td>
                <td className="py-2 pr-4">0</td>
                <td className="py-2">0</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 text-white">Unattempted, 13th onwards</td>
                <td className="py-2 pr-4 text-red-400">&minus;{XAT_SKIP_PENALTY.toFixed(2)} each</td>
                <td className="py-2">0</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-slate-400">
          Your XAT percentile is based on the Part 1 score only. GK is scored separately and is used by XLRI in its own selection process.
        </p>
      </Card>

      <Card>
        <h2 id="how-to" className="text-2xl font-bold text-white mb-3">How to calculate your XAT score</h2>
        <p className="mb-3">
          <strong className="text-white">Part 1 score</strong> = correct answers &minus; 0.25 &times; wrong answers &minus; 0.10 &times;
          (unattempted questions &minus; 12, if more than 12)
        </p>
        <p className="mb-2 text-white font-semibold">Worked example</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>{EX.correct} correct, {EX.wrong} wrong and {EX.skipped} unattempted in Part 1</li>
          <li>Marks from answers: {EX.correct} &minus; {EX.wrong} &times; 0.25 = {exRaw.toFixed(2)}</li>
          <li>Unattempted penalty: ({EX.skipped} &minus; {XAT_FREE_SKIPS}) &times; 0.10 = {exPenalty.toFixed(2)}</li>
          <li>
            Part 1 score: <strong style={{ color: accentColor }}>{exFinal.toFixed(2)}</strong>{" "}
            (under the old 8-question rule it would have been {exOldRule.toFixed(2)})
          </li>
        </ul>
        <h3 className="text-lg font-bold text-white mt-5 mb-2">Using the calculator</h3>
        <ol className="list-decimal pl-5 space-y-1">
          {XAT_HOWTO_STEPS.map((s) => (
            <li key={s.name}>
              <span className="text-white">{s.name}:</span> {s.text}
            </li>
          ))}
        </ol>
      </Card>

      <Card>
        <h2 className="text-2xl font-bold text-white mb-3">Should you guess or skip in XAT 2027?</h2>
        <p className="mb-2">
          The first {XAT_FREE_SKIPS} skips are free, so use them on questions where you cannot narrow the options. After that, every
          blank costs {XAT_SKIP_PENALTY.toFixed(2)}.
        </p>
        <p>
          A blind guess among five options is worth 0.2 &times; 1 &minus; 0.8 &times; 0.25 = 0 marks on average, which beats the
          &minus;{XAT_SKIP_PENALTY.toFixed(2)} for a 13th skip. If you can rule out even one option, the expected value of a guess
          turns positive (0.25 &times; 1 &minus; 0.75 &times; 0.25 &asymp; +0.06).
        </p>
      </Card>

      <Card>
        <h2 className="text-2xl font-bold text-white mb-4">XAT score calculator FAQs</h2>
        <div className="space-y-3">
          {XAT_FAQS.map((f) => (
            <details key={f.q} className="rounded-xl bg-[#050818] border border-slate-800 p-4">
              <summary className="cursor-pointer font-semibold text-white">{f.q}</summary>
              <p className="mt-2 text-slate-400">{f.a}</p>
            </details>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-bold text-white mb-3">Related MBA tools and guides</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {related.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline" style={{ color: accentColor }}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
