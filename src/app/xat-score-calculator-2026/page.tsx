import type { Metadata } from 'next';
import XATScoreCalculator from '../../../components/XAT/XATScoreCalculator';
import XATMarkingScheme from '../../../components/XAT/XATMarkingScheme';
import { XAT_FAQS, XAT_HOWTO_STEPS } from '../../../components/XAT/xatSeoContent';
import FBBSPromoCard from '@/components/FBBSPromoCard';
import ScalerPromoCard from '@/components/ScalerPromoCard';

// The URL keeps "2026" because it already ranks; the page targets XAT 2027.
const PAGE_URL = 'https://www.getedunext.com/xat-score-calculator-2026';
const TITLE = 'XAT Score Calculator 2027: New Marking Scheme & Percentile';
const DESCRIPTION =
  'Free XAT 2027 score calculator with the new marking scheme: +1 correct, −0.25 wrong, 12 skips free then −0.10 each. Get your section-wise score and percentile.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    'XAT score calculator, XAT score calculator 2027, XAT 2027 marking scheme, XAT negative marking, XAT unattempted questions penalty, XAT percentile calculator, XAT response sheet, XAT 2027, XLRI',
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: 'EduNext',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

export default function Page() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'XAT Score Calculator 2027',
    url: PAGE_URL,
    description: DESCRIPTION,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    publisher: { '@type': 'Organization', name: 'EduNext', url: 'https://www.getedunext.com' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: XAT_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to calculate your XAT 2027 score',
    description:
      'Calculate your XAT 2027 Part 1 score from your response sheet using the new marking scheme: +1 correct, −0.25 wrong, first 12 unattempted free, −0.10 for each unattempted question after that.',
    totalTime: 'PT2M',
    step: XAT_HOWTO_STEPS.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${PAGE_URL}#how-to`,
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.getedunext.com' },
      { '@type': 'ListItem', position: 2, name: 'XAT Score Calculator 2027', item: PAGE_URL },
    ],
  };

  return (
    <>
      {[appSchema, faqSchema, howToSchema, breadcrumbSchema].map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <XATScoreCalculator>
        <XATMarkingScheme />
      </XATScoreCalculator>
      {/* FBBS Partnership Banner — EduNext Partner */}
      <FBBSPromoCard />
      <ScalerPromoCard />
    </>
  );
}
