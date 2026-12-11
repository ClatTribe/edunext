"use client"
// "Apply now" for a partner college. Opens the partner's own form (exact UTM /
// referral link) in a new tab and, if there is a coupon, copies it first so the
// student can paste it on the form.
import { useState } from "react"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

export default function PartnerApplyButton({
  id,
  href,
  coupon,
  placement,
  label = "Apply now",
  className = "",
}: {
  id: string
  href: string
  coupon?: string
  placement: string
  label?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener"
      onClick={() => {
        if (coupon) {
          navigator.clipboard?.writeText(coupon).then(() => setCopied(true)).catch(() => {})
        }
        window.gtag?.("event", "partner_apply_click", { partner_id: id, placement })
      }}
      className={
        "inline-flex items-center justify-center rounded-lg bg-[#F59E0B] px-4 py-2 text-sm font-bold text-[#050818] hover:bg-amber-300 transition-colors " +
        className
      }
    >
      {copied ? `Code ${coupon} copied · opening form` : label}
    </a>
  )
}

export function CopyCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard?.writeText(code).then(() => setCopied(true)).catch(() => {})}
      className="rounded-md border border-dashed border-amber-400/60 bg-amber-400/10 px-2 py-0.5 font-mono text-xs font-bold text-amber-300 hover:bg-amber-400/20"
      aria-label={`Copy code ${code}`}
    >
      {copied ? "Copied" : code}
    </button>
  )
}
