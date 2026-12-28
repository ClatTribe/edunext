import React from "react"
import { withPartnerFeeLinks } from "../../../../../lib/partnerColleges"
import MbaSeoBlock, { MbaHeading } from "../../../../../components/microsite/MbaSeoBlock"
import { getMbaMetaFacts } from "../../../../../lib/collegeData"
import { supabase } from "../../../../../lib/supabase"
import { mbaMeta, cleanLocation } from "../../../../../lib/collegeSeo"
import CourseFeesClient from "./CourseFeesClient"
import { collegeRobots } from "../../../../../lib/collegeIndexing"
import CollegeJsonLd from "../../../../../components/microsite/CollegeJsonLd"
import DataFreshness from "../../../../../components/microsite/DataFreshness"

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: college } = await supabase.from("college_microsites").select("college_name, location").eq("slug", slug).single()
  
  if (!college) return { title: "Courses & Fees | EduNext" }

  const name = college.college_name
  const mba = mbaMeta("course-and-fees", slug, name, college.location, (await getMbaMetaFacts(slug)) || undefined)
  if (mba) return mba
  const location = cleanLocation(college.location)

  return {
    title: `${name} Courses & Fees 2026`,
    description: `Check out the detailed courses and fee structure for ${name}${location ? `, ${location}` : ""}.`,
    alternates: {
      canonical: `https://www.getedunext.com/college/${slug}/course-and-fees`
    },
    openGraph: {
      title: `${name} Courses & Fees 2026`,
      description: `Check out the detailed courses and fee structure for ${name}${location ? `, ${location}` : ""}.`,
    }
  }
}

// Adds noindex when this page has no real data (see lib/collegeIndexing.ts).
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const [meta, robots] = await Promise.all([baseMetadata(props), collegeRobots(slug, "course-and-fees")])
  return robots ? { ...meta, robots } : meta
}

export default async function CoursesAndFeesPage({ params }: { params: Promise<{ slug: string }> }) {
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

  const rawFees: any[] = withPartnerFeeLinks(micrositeData?.fees || college?.fees || [])
  const uniqueHeadings = Array.from(new Set(rawFees.map(item => item.heading?.trim() || "General Courses")))

  return (
    <>
      <MbaHeading slug={slug} section="course-and-fees" />
      <CollegeJsonLd slug={slug} college={college} section="course-and-fees" />
      <DataFreshness data={rawFees} updatedAt={college.updated_at} label="fee data" />
    <div className="space-y-12 max-w-7xl mx-auto px-4 py-12 pb-24">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-12 bg-amber-500" />
          <span className="text-xs font-black uppercase tracking-[0.4em] text-amber-500">Academic & Financials</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
          Courses & <span className="text-amber-500">Fees.</span>
        </h2>
      </div>

      <CourseFeesClient rawFees={rawFees} uniqueHeadings={uniqueHeadings} />
    </div>
      <MbaSeoBlock slug={slug} section="course-and-fees" />
    </>
  )
}