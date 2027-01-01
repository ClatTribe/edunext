import React from "react"
import MbaSeoBlock, { MbaHeading } from "../../../../../components/microsite/MbaSeoBlock"
import ScalerPromoCard from "@/components/ScalerPromoCard"
import { getMbaMetaFacts } from "../../../../../lib/collegeData"
import { supabase } from "../../../../../lib/supabase"
import AdmissionClient from "./AdmissionClient"
import Link from "next/link"
import { MBA_PARTNERS } from "../../../../../lib/mbaForms"
import { mbaMeta, cleanLocation } from "../../../../../lib/collegeSeo"
import FBBSPromoCard from '@/components/FBBSPromoCard';
import { showsThirdPartyPromos } from "../../../../../lib/noPromoColleges"
import { collegeRobots } from "../../../../../lib/collegeIndexing"
import CollegeJsonLd from "../../../../../components/microsite/CollegeJsonLd"
import DataFreshness from "../../../../../components/microsite/DataFreshness"

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: college } = await supabase.from("college_microsites").select("college_name, location").eq("slug", slug).single()
  
  if (!college) return { title: "Admission | EduNext" }

  const name = college.college_name
  const location = cleanLocation(college.location)

  const mba = mbaMeta("admission", slug, name, college.location, (await getMbaMetaFacts(slug)) || undefined)
  if (mba) return mba

  return {
    title: `${name} Admission 2027 — Application Form, Eligibility, Dates & Process`,
    description: `${name} admission 2027: application form dates, eligibility criteria, fees, entrance exams accepted, and step-by-step process. Apply now for 2027-28 academic year${location ? ` in ${location}` : ""}.`,
    alternates: {
      canonical: `https://www.getedunext.com/college/${slug}/admission`
    },
    openGraph: {
      title: `${name} Admission 2027 — Application Form, Eligibility, Dates & Process`,
      description: `${name} admission 2027: application form dates, eligibility criteria, fees, entrance exams accepted, and step-by-step process. Apply now for 2027-28 academic year${location ? ` in ${location}` : ""}.`,
    }
  }
}

// Adds noindex when this page has no real data (see lib/collegeIndexing.ts).
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const [meta, robots] = await Promise.all([baseMetadata(props), collegeRobots(slug, "admission")])
  return robots ? { ...meta, robots } : meta
}

export default async function AdmissionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const { data: college } = await supabase
    .from("college_microsites")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!college) return null

  const micrositeData = typeof college.microsite_data === 'string'
    ? JSON.parse(college.microsite_data)
    : college.microsite_data

  const admissionData: any[] = micrositeData?.admission || college?.admission || []
  const uniqueHeadings = Array.from(new Set(admissionData.map(item => item.heading?.trim() || "General Information")))

  const partner = MBA_PARTNERS.find((p) => p.micrositeSlug === slug)

  return (
    <>
      <MbaHeading slug={slug} section="admission" />
      <CollegeJsonLd slug={slug} college={college} section="admission" />
      <DataFreshness data={admissionData} updatedAt={college.updated_at} label="admission data" />
    <>
      {partner && (
        <div className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-sm">
          <span className="font-semibold text-white">{college.college_name} application form 2027-29: </span>
          <Link href={`/mba-forms/${partner.slug}`} className="text-amber-400 underline">check last date &amp; apply link</Link>
          <span className="text-slate-400"> · </span>
          <Link href="/forms-and-deadlines/mba" className="text-amber-400 underline">all MBA forms open now</Link>
        
      {/* FBBS Partnership Banner */}
      {showsThirdPartyPromos(slug) && <FBBSPromoCard />}
</div>
      )}
      <AdmissionClient admissionData={admissionData} uniqueHeadings={uniqueHeadings} />
    </>
      {partner && <ScalerPromoCard collegeSlug={slug} />}
      <MbaSeoBlock slug={slug} section="admission" />
    </>
  )
}
