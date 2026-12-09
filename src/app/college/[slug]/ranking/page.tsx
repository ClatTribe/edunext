import React from "react"
import MbaSeoBlock, { MbaHeading } from "../../../../../components/microsite/MbaSeoBlock"
import { getMbaMetaFacts } from "../../../../../lib/collegeData"
import { supabase } from "../../../../../lib/supabase"
import { mbaMeta, cleanLocation } from "../../../../../lib/collegeSeo"
import RankingClient from "./RankingClient"
import { collegeRobots } from "../../../../../lib/collegeIndexing"

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: college } = await supabase.from("college_microsites").select("college_name, location").eq("slug", slug).single()
  
  if (!college) return { title: "Ranking | EduNext" }

  const name = college.college_name
  const mba = mbaMeta("ranking", slug, name, college.location, (await getMbaMetaFacts(slug)) || undefined)
  if (mba) return mba
  const location = cleanLocation(college.location)

  return {
    title: `${name} Ranking 2026`,
    description: `Check out the national and international rankings and recognition for ${name}${location ? `, ${location}` : ""}.`,
    alternates: {
      canonical: `https://www.getedunext.com/college/${slug}/ranking`
    },
    openGraph: {
      title: `${name} Ranking 2026`,
      description: `Check out the national and international rankings and recognition for ${name}${location ? `, ${location}` : ""}.`,
    }
  }
}

// Adds noindex when this page has no real data (see lib/collegeIndexing.ts).
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const [meta, robots] = await Promise.all([baseMetadata(props), collegeRobots(slug, "ranking")])
  return robots ? { ...meta, robots } : meta
}

export default async function RankingPage({ params }: { params: Promise<{ slug: string }> }) {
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

  const rankingData: any[] = micrositeData?.ranking || college?.ranking || []
  const uniqueHeadings = Array.from(new Set(rankingData.map(item => item.heading?.trim() || "General Recognition")))

  return (
    <>
      <MbaHeading slug={slug} section="ranking" />
    <RankingClient rankingData={rankingData} uniqueHeadings={uniqueHeadings} />
      <MbaSeoBlock slug={slug} section="ranking" />
    </>
  )
}
