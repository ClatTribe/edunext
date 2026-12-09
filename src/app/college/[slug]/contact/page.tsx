import React from "react"
import MbaSeoBlock, { MbaHeading } from "../../../../../components/microsite/MbaSeoBlock"
import { getMbaMetaFacts } from "../../../../../lib/collegeData"
import { supabase } from "../../../../../lib/supabase"
import ContactClient from "./ContactClient"
import { collegeRobots } from "../../../../../lib/collegeIndexing"

async function baseMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data: college } = await supabase.from("college_microsites").select("college_name, location").eq("slug", slug).single()
  
  if (!college) return { title: "Contact | EduNext" }

  const name = college.college_name
  const location = college.location

  return {
    title: `Contact ${name} 2026`,
    description: `Get official contact details, address, and website information for ${name}, ${location}.`,
    alternates: {
      canonical: `https://www.getedunext.com/college/${slug}/contact`
    },
    openGraph: {
      title: `Contact ${name} 2026`,
      description: `Get official contact details, address, and website information for ${name}, ${location}.`,
    }
  }
}

// Adds noindex when this page has no real data (see lib/collegeIndexing.ts).
export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const [meta, robots] = await Promise.all([baseMetadata(props), collegeRobots(slug, "contact")])
  return robots ? { ...meta, robots } : meta
}

export default async function ContactPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const { data: college } = await supabase
    .from("college_microsites")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!college) return null

  return (
    <>
      <MbaHeading slug={slug} section="contact" />
    <ContactClient college={college} />
      <MbaSeoBlock slug={slug} section="contact" />
    </>
  )
}
