import type { Metadata } from "next";
import Link from "next/link";
import FormsPageClient from "../../../../components/forms-and-deadlines/FormsPageClient";
import { ExamTab, TAB_SEO } from "../../../../components/forms-and-deadlines/constants";
import CatResultShortlist from "../../../../components/CatResultShortlist"
import { CAT_RESULT, openForms } from "../../../../lib/catResult2026"
import FBBSPromoCard from '@/components/FBBSPromoCard';
import ScalerPromoCard from '@/components/ScalerPromoCard';
import PartnerCollegesSection from "../../../../components/partners/PartnerCollegesSection"

const seo = TAB_SEO[ExamTab.MBA];
const URL = "https://www.getedunext.com/forms-and-deadlines/mba";

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  openGraph: { title: seo.title, description: seo.description, url: URL },
  alternates: { canonical: URL },
};

// Rebuilt daily so the open-form lists stay current.
export const revalidate = 86400

function buildFaqs() {
  const open = openForms()
  return [
    {
      q: "Which MBA application forms are still open after the CAT 2026 result?",
      a: open.length
        ? `Forms with a published last date that are still open: ${open.map((f) => `${f.name} (${f.lastDate})`).join(", ")}. Check each college's own site before you apply.`
        : "The dated forms we track have closed. The list above shows colleges that have not published a closing date.",
    },
    {
      q: "Do I need to fill a separate form if I have a CAT 2026 score?",
      a: "Yes, for most colleges outside the IIMs. CAT gives you a score, but most private B-schools and the IITs shortlist only candidates who also fill their own application form.",
    },
    {
      q: "What can I do if I missed the first-round MBA deadlines?",
      a: "Apply to the colleges whose forms are still open. Several private B-schools have not published a closing date. XAT 2027 and CMAT 2027 scores are also accepted by many of the same colleges, if you registered for those exams.",
    },
    {
      q: "Which MBA colleges can I get with 60 to 80 percentile in CAT?",
      a: "Many private B-schools in Delhi NCR, Mumbai, Pune and Bangalore admit students in the 60 to 85 percentile range. See EduNext's percentile-wise lists for indicative cutoffs.",
    },
  ]
}

export default function MBAFormsPage() {
  const FAQS = buildFaqs();
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PartnerCollegesSection
        track="MBA"
        placement="forms-mba"
        className="mb-10"
        title="Apply now: partner B-schools for 2027-29"
        intro="Rolling admissions with direct application links and fee-discount codes. The full tracker of every MBA form and last date is below."
      />
      <FormsPageClient examTab={ExamTab.MBA} examLabel="MBA" />

      <CatResultShortlist placement="mba-forms-hub" className="mt-12 max-w-4xl" />

      <section className="mt-12 max-w-4xl text-slate-300 leading-relaxed">
        <h2 className="text-xl sm:text-2xl font-bold text-amber-400 mb-3">MBA application forms 2027: how to plan your applications</h2>
        <p className="mb-3">
          The CAT 2026 result was declared on <strong>{CAT_RESULT.declaredOn}</strong>. Many first-round applications for the 2027-29
          batch have closed, and the ones still open mostly close in January 2027. Use this page to track each form&apos;s last date and
          apply on the official portal of each school.
        </p>
        <p className="mb-3">
          Not sure where your score fits? Use the percentile tool above, or browse{" "}
          <Link href="/mba-colleges-by-cat-percentile/70" className="text-amber-400 underline">MBA colleges accepting 70 percentile</Link>,{" "}
          <Link href="/mba-colleges-by-cat-percentile/80" className="text-amber-400 underline">80 percentile</Link> and{" "}
          <Link href="/mba-colleges-by-cat-percentile/90" className="text-amber-400 underline">90 percentile</Link>.
        </p>
        <p className="mb-6">
          City lists:{" "}
          <Link href="/best-colleges/mba-colleges-in-pune" className="text-amber-400 underline">MBA colleges in Pune</Link>,{" "}
          <Link href="/best-colleges/mba-colleges-in-bangalore" className="text-amber-400 underline">Bangalore</Link>,{" "}
          <Link href="/best-colleges/mba-colleges-in-mumbai" className="text-amber-400 underline">Mumbai</Link>,{" "}
          <Link href="/best-colleges/mba-colleges-in-noida" className="text-amber-400 underline">Noida</Link> and{" "}
          <Link href="/best-colleges/mba-colleges-in-delhi" className="text-amber-400 underline">Delhi</Link>.
        </p>
        <h2 className="text-xl font-bold text-amber-400 mb-3">Frequently asked questions</h2>
        {FAQS.map((f) => (
          <div key={f.q} className="mb-4">
            <h3 className="font-semibold text-white">{f.q}</h3>
            <p className="text-slate-400">{f.a}</p>
          </div>
        ))}
        <p className="text-xs text-slate-500 mt-6">
          Dates checked between 2 October and {CAT_RESULT.formsCheckedOn}. Always confirm on the school&apos;s official site before applying.
        </p>
      
      {/* FBBS Partnership Banner — EduNext Partner */}
      <FBBSPromoCard />
      <ScalerPromoCard />
</section>
    </>
  );
}
