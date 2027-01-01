// Decides which /college/[slug]/* pages Google should index.
//
// Why: after the September 2026 spam update the site lost most of its
// impressions. Thousands of college pages (and sub-tabs) have no real data,
// which reads as scaled, low-value content. Pages without data stay reachable
// for users but get `noindex, follow` and are left out of the sitemap.

import { supabase } from "./supabase"

export type CollegeSection =
  | "overview"
  | "course-and-fees"
  | "admission"
  | "cutoff"
  | "placement"
  | "ranking"
  | "reviews"
  | "contact"

/** Sections whose tables count as "real data" for a college. */
export const DATA_SECTIONS = ["fees", "admission", "cutoff", "placement"] as const
type DataKey = (typeof DATA_SECTIONS)[number]

/**
 * A college overview page is indexed only when at least this many of
 * DATA_SECTIONS have data. 1 = noindex only colleges with no data at all
 * (about 3,500 of 20,800 today). Raise to 2 to prune harder (about 8,500).
 */
export const MIN_SECTIONS_FOR_INDEX = 1

/** Sub-tabs that are never indexed: thin, templated, or duplicated elsewhere. */
const ALWAYS_NOINDEX: CollegeSection[] = ["ranking", "reviews", "contact"]

const SECTION_KEY: Partial<Record<CollegeSection, DataKey>> = {
  "course-and-fees": "fees",
  admission: "admission",
  cutoff: "cutoff",
  placement: "placement",
}

const NOINDEX = { index: false, follow: true } as const

/** True when a section value is an array holding at least one table with rows (or any non-table item). */
export function hasData(value: unknown): boolean {
  if (typeof value === "string") {
    try { value = JSON.parse(value) } catch { return false }
  }
  if (!Array.isArray(value) || value.length === 0) return false
  return value.some((item: unknown) => {
    const rows = item && typeof item === "object" ? (item as { rows?: unknown }).rows : undefined
    return Array.isArray(rows) ? rows.length > 0 : !!item
  })
}

/** Number of DATA_SECTIONS with data, for a row that has those columns selected. */
export function dataSectionCount(college: Partial<Record<DataKey, unknown>> | null | undefined): number {
  if (!college) return 0
  return DATA_SECTIONS.filter((k) => hasData(college[k])).length
}

export function isIndexableCollege(college: Partial<Record<DataKey, unknown>> | null | undefined): boolean {
  return dataSectionCount(college) >= MIN_SECTIONS_FOR_INDEX
}

/** Whether one sub-tab of an indexable college should be indexed. */
export function isIndexableSection(
  college: Partial<Record<DataKey, unknown>> | null | undefined,
  section: CollegeSection
): boolean {
  if (ALWAYS_NOINDEX.includes(section)) return false
  if (!isIndexableCollege(college)) return false
  const key = SECTION_KEY[section]
  return key ? hasData(college?.[key]) : true
}

/**
 * The `robots` value for a college page's metadata, or undefined to keep the
 * default (index, follow). Reads only the four small data columns.
 */
export async function collegeRobots(slug: string, section: CollegeSection) {
  if (ALWAYS_NOINDEX.includes(section)) return NOINDEX
  const { data: college, error } = await supabase
    .from("college_microsites")
    .select("fees, admission, cutoff, placement")
    .eq("slug", slug)
    .single()
  // On a lookup error keep the page indexable rather than dropping it by accident.
  if (error || !college) return undefined
  return isIndexableSection(college, section) ? undefined : NOINDEX
}

/** Latest 4-digit year (2015-2035) mentioned in a section's table headings, if any. */
export function latestDataYear(value: unknown): number | null {
  if (!Array.isArray(value)) return null
  let best: number | null = null
  for (const item of value) {
    const text = `${item?.heading ?? ""}`
    for (const m of text.matchAll(/\b(20[1-3]\d)\b/g)) {
      const y = Number(m[1])
      if (!best || y > best) best = y
    }
    // A placement batch "2024-26" was placed in its final year, 2026.
    if (/placement/i.test(text)) {
      for (const m of text.matchAll(/\b20[1-3]\d\s*[-–]\s*(?:20)?([1-3]\d)\b/g)) {
        const y = 2000 + Number(m[1])
        if (!best || y > best) best = y
      }
    }
  }
  return best
}
