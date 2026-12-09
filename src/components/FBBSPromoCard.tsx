'use client';

import React from 'react';
import Link from 'next/link';

/**
 * FBBSPromoCard — First Bridge Business School partnership banner
 *
 * Drop this onto any MBA / CAT / XAT related page.
 * Uses Tailwind classes only (no extra dependencies).
 */
export default function FBBSPromoCard() {
  return (
    <div className="my-8 rounded-2xl border border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 shadow-sm overflow-hidden">
      {/* Top accent bar */}
      <div className="h-1.5 bg-gradient-to-r from-orange-500 to-amber-500" />

      <div className="px-5 py-5 sm:px-7 sm:py-6">
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Logo placeholder — FBBS initials */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white font-bold text-sm leading-none">
              FBBS
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                EduNext Partner School
              </p>
              <h3 className="text-base font-bold text-gray-900 leading-tight">
                First Bridge Business School
              </h3>
            </div>
          </div>

          {/* Fee badge */}
          <div className="flex flex-col items-end">
            <span className="text-xs text-gray-400 line-through">₹1,500</span>
            <span className="text-xl font-extrabold text-orange-600 leading-none">
              ₹1,000
            </span>
            <span className="text-xs text-gray-500">Application Fee</span>
          </div>
        </div>

        {/* Body */}
        <p className="mt-3 text-sm text-gray-700 leading-relaxed">
          FBBS is an EduNext partner school offering PGDM &amp; MBA programmes with strong
          industry placements. EduNext students get an exclusive{' '}
          <span className="font-semibold text-orange-700">₹500 off</span> on the
          application fee — apply with coupon code{' '}
          <span className="font-mono font-bold bg-orange-100 text-orange-800 px-1.5 py-0.5 rounded">
            FBBSO3lFo12P
          </span>
          .
        </p>

        {/* CTA row */}
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="https://www.fbbs.ac.in/admission/application-form?source=16"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 transition-colors"
          >
            Apply Now →
          </Link>
          <Link
            href="https://www.fbbs.ac.in/enquiry?source=16"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-700 hover:bg-orange-50 transition-colors"
          >
            Enquire Now
          </Link>
        </div>

        {/* Fine print */}
        <p className="mt-3 text-xs text-gray-400">
          Use code <span className="font-mono">FBBSO3lFo12P</span> at checkout to get ₹500
          off. Valid for all EduNext visitors. Powered by EduNext Admissions.
        </p>
      </div>
    </div>
  );
}
