import React from "react"
import MbaSeoBlock, { MbaHeading } from "../../../../../components/microsite/MbaSeoBlock"
import MbaReview, { getReviewFor } from "../../../../../components/microsite/MbaReview"
import { supabase } from "../../../../../lib/supabase"
import { cleanLocation } from "../../../../../lib/collegeSeo"
import ReviewsClient from "./ReviewsClient"
import { collegeRobots } from "../../../../../lib/collegeIndexing"

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const url = `https://www.getedunext.com/college/${slug}/reviews`

  // B-schools: target "<name> review", "is <name> worth it", "<name> pros and cons".
  const review = await getReviewFor(slug)
  if (review) {
    return {
      title: review.title,
      description: review.description,
      alternates: { canonical: url },
      openGraph: { title: review.title, description: review.description, url, type: "article" },
      ...(review.indexable ? {} : { robots: { index: false, follow: true } }),
    }
  }

  const { data: college } = await supabase.from("college_microsites").select("college_name, location").eq("slug", slug).single()
  if (!college) return { title: "Reviews | EduNext" }
  // Non-B-school review tabs stay noindex (lib/collegeIndexing.ts).
  const robots = await collegeRobots(slug, "reviews")

  const name = college.college_name
  const location = cleanLocation(college.location)
  const description = `Student reviews and ratings for ${name}${location ? `, ${location}` : ""}: campus life, faculty and facilities.`
  return {
    title: `${name} Reviews & Ratings 2026`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${name} Reviews & Ratings 2026`, description, url },
    ...(robots ? { robots } : {}),
  }
}

export default async function ReviewsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const { data: college } = await supabase
    .from("college_microsites")
    .select("*")
    .eq("slug", slug)
    .single()

  if (!college) return null

  const micrositeData = typeof college.microsite_data === 'string'
    ? JSON.parse(college.microsite_data)
    : college.microsite_data

  const reviewsData = micrositeData?.reviews || college?.reviews
  const aggregateRating = reviewsData?.aggregate_rating
  const review = await getReviewFor(slug)

  return (
    <>
      <MbaHeading slug={slug} section="reviews" />
      {review ? (
        <>
          <MbaReview slug={slug} />
          {aggregateRating && <div className="mt-8"><ReviewsClient aggregateRating={aggregateRating} /></div>}
        </>
      ) : (
        <ReviewsClient aggregateRating={aggregateRating} />
      )}
      <MbaSeoBlock slug={slug} section="reviews" />
    </>
  )
}
