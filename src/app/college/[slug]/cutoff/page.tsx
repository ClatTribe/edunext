import React from "react"
import MbaSeoBlock, { MbaHeading } from "../../../../../components/microsite/MbaSeoBlock"
import ScalerPromoCard from "@/components/ScalerPromoCard"
import { getMbaMetaFacts } from "../../../../../lib/collegeData"
import { supabase } from "../../../../../lib/supabase"
import { mbaMeta, cleanLocation } from "../../../../../lib/collegeSeo"
import CutoffClient from "./CutoffClient"
import Link from "next/link"
import { isManagementCollege } from "../../../../../lib/collegeSeo"
import FBBSPromoCard from '@/components/FBBSPromoCard';
import { showsThirdPartyPromos } from "../../../../../lib/noPromoColleges"
import { collegeRobots } from "../../../../../lib/collegeIndexing"
import CollegeJsonLd from "../../../../../components/microsite/CollegeJsonLd"
import DataFreshness from "../../../../../components/microsite/DataFreshness"

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: college } = await supabase.from("college_microsites").select("college_name, location").eq("slug", slug).single()
  
  if (!college) return { title: "Cutoff | EduNext" }

  const name = college.college_name
  const mba = mbaMeta("cutoff", slug, name, college.location, (await getMbaMetaFacts(slug)) || undefined)
  if (mba) return mba
  const location = cleanLocation(college.location)

  return {
    title: `${name} Cutoff 2026 — Branch-wise Opening & Closing Ranks, Category Cutoffs`,
    description: `Check ${name} cutoff 2026: branch-wise opening & closing ranks, category-wise (General/OBC/SC/ST) closing ranks, merit list, and admission eligibility${location ? ` in ${location}` : ""}. Updated for 2026.`,
    alternates: {
      canonical: `https://www.getedunext.com/college/${slug}/cutoff`
    },
    openGraph: {
      title: `${name} Cutoff 2026 — Branch-wise Opening & Closing Ranks, Category Cutoffs`,
      description: `Check ${name} cutoff 2026: branch-wise opening & closing ranks, category-wise (General/OBC/SC/ST) closing ranks, merit list, and admission eligibility${location ? ` in ${location}` : ""}. Updated for 2026.`,
    }
  }
}

// Adds noindex when this page has no real data (see lib/collegeIndexing.ts).
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const [meta, robots] = await Promise.all([baseMetadata(props), collegeRobots(slug, "cutoff")])
  return robots ? { ...meta, robots } : meta
}

export default async function CutoffPage({ params }: { params: Promise<{ slug: string }> }) {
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

  const cutoffData: any[] = micrositeData?.cutoff || college?.cutoff || []
  const uniqueHeadings = Array.from(new Set(cutoffData.map(item => item.heading?.trim() || "General Data")))

  const isBSchool = isManagementCollege(slug, college.college_name)

  return (
    <>
      <MbaHeading slug={slug} section="cutoff" />
      <CollegeJsonLd slug={slug} college={college} section="cutoff" />
      <DataFreshness data={cutoffData} updatedAt={college.updated_at} label="cutoff data" />
    <>
      {isBSchool && (
        <div className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-sm text-slate-300">
          <span className="font-semibold text-white">CAT 2026 result is out: </span>
          <Link href="/cat-percentile-predictor" className="text-amber-400 underline">predict your CAT percentile</Link>
          <span className="text-slate-400"> · </span>
          <Link href="/cat-college-predictor" className="text-amber-400 underline">colleges you can get at your percentile</Link>
          <span className="text-slate-400"> · </span>
          <Link href="/forms-and-deadlines/mba" className="text-amber-400 underline">MBA forms open now</Link>
          {slug.startsWith("iim-") && (
            <>
              <span className="text-slate-400"> · </span>
              <Link href="/iim-cutoff" className="text-amber-400 underline">compare all 22 IIM cutoffs</Link>
            </>
          )}
        
      {/* FBBS Partnership Banner */}
      {showsThirdPartyPromos(slug) && <FBBSPromoCard />}
</div>
      )}
      <CutoffClient cutoffData={cutoffData} uniqueHeadings={uniqueHeadings} />
    </>
      {isBSchool && <ScalerPromoCard collegeSlug={slug} />}
      <MbaSeoBlock slug={slug} section="cutoff" />
    </>
  )
}
