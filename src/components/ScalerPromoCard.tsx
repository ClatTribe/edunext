import React from 'react';
import Link from 'next/link';
import PartnerApplyButton from '../../components/partners/PartnerApplyButton';
import { PARTNER_COLLEGES } from '../../lib/partnerColleges';

/** Colleges that asked for no promotions of other institutes on their own pages. */
const NO_PROMO_COLLEGES = ['maharaja-agrasen-business-school-new-delhi'];

const scaler = PARTNER_COLLEGES.find((p) => p.id === 'scaler');

/**
 * ScalerPromoCard: Scaler School of Business partnership banner, shown next to
 * FBBSPromoCard. The apply link comes from lib/partnerColleges.ts.
 *
 * Pass `collegeSlug` on /college/<slug> pages so colleges that opted out of
 * third-party promotions are respected.
 */
export default function ScalerPromoCard({ collegeSlug }: { collegeSlug?: string }) {
  if (!scaler || (collegeSlug && NO_PROMO_COLLEGES.includes(collegeSlug))) return null;

  return (
    <div className="my-8 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-sm overflow-hidden">
      <div className="h-1.5 bg-gradient-to-r from-blue-600 to-indigo-500" />

      <div className="px-5 py-5 sm:px-7 sm:py-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white font-bold text-sm leading-none">
              SSB
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">
                EduNext Partner School
              </p>
              <h3 className="text-base font-bold text-gray-900 leading-tight">{scaler.name}</h3>
            </div>
          </div>

          <div className="flex flex-col sm:items-end">
            <span className="text-xl font-extrabold text-blue-700 leading-none">No CAT needed</span>
            <span className="mt-1 text-xs text-gray-500">Application and interviews</span>
          </div>
        </div>

        <p className="mt-3 text-sm text-gray-700 leading-relaxed">
          An alternative to a traditional MBA: an 18-month, full-time PGP in Management &amp;
          Technology on campus in Bengaluru. Graduates can apply for the batch starting in August
          2027, and freshers are welcome.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <PartnerApplyButton id={scaler.id} href={scaler.applyUrl} placement="scaler-banner" label="Apply Now →" />
          <Link
            href="/blogs/scaler-school-of-business-admission-2027-fees-eligibility-how-to-apply"
            className="inline-flex items-center rounded-lg border border-blue-300 bg-white px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
          >
            Fees &amp; eligibility
          </Link>
        </div>

        <p className="mt-3 text-xs text-gray-500">
          Scaler awards a PGP certificate, not an MBA degree. EduNext may receive a fee when a
          student joins.
        </p>
      </div>
    </div>
  );
}
