import React from 'react';
import { GraduationCap } from 'lucide-react';
import Link from 'next/link';

const FOOTER_COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "CAT, XAT & CMAT Tools",
    links: [
      { href: "/cat-college-predictor", label: "CAT College Predictor" },
      { href: "/cat-percentile-predictor", label: "CAT Percentile Predictor" },
      { href: "/iim-cutoff", label: "IIM Cutoff 2026" },
      { href: "/cat-admit-card", label: "CAT Admit Card 2026" },
      { href: "/xat-score-calculator-2026", label: "XAT Score Calculator 2027" },
      { href: "/forms-and-deadlines/mba", label: "MBA Forms & Deadlines" },
      { href: "/application-forms-2027", label: "BBA, IPM & MBA Application Forms 2027" },
    ],
  },
  {
    title: "MBA Colleges",
    links: [
      { href: "/best-colleges/mba-colleges", label: "Top MBA Colleges in India" },
      { href: "/best-colleges/cat-colleges-for-mba", label: "Colleges Accepting CAT" },
      { href: "/best-colleges/cmat-colleges-for-mba", label: "Colleges Accepting CMAT" },
      { href: "/mba-colleges-by-cat-percentile/70", label: "MBA Colleges by CAT Percentile" },
      { href: "/best-colleges/mba-colleges-in-delhi", label: "Best MBA Colleges in Delhi" },
      { href: "/best-colleges/mba-colleges-in-mumbai", label: "Best MBA Colleges in Mumbai" },
      { href: "/best-colleges/mba-colleges-in-pune", label: "Best MBA Colleges in Pune" },
      { href: "/best-colleges/mba-colleges-in-bangalore", label: "Best MBA Colleges in Bangalore" },
    ],
  },
  {
    title: "Other Exams",
    links: [
      { href: "/neet-score-calculator", label: "NEET Score Calculator" },
      { href: "/neet-call-predictor", label: "NEET College Predictor" },
      { href: "/neet-starter-kit", label: "NEET Starter Kit" },
      { href: "/jee-score-calculator", label: "JEE Score Calculator" },
      { href: "/forms-and-deadlines/jee", label: "JEE Forms & Deadlines" },
    ],
  },
  {
    title: "Discover",
    links: [
      { href: "/find-colleges", label: "Find Colleges" },
      { href: "/find-scholarships", label: "Find Scholarships" },
      { href: "/blogs", label: "Blogs" },
      { href: "/news", label: "News" },
      { href: "/magazine", label: "Magazine" },
      { href: "/contact-us", label: "Contact Us" },
    ],
  },
];

const Footer: React.FC = () => {
  return (
    <footer
      className="pt-12 pb-10 px-6 border-t"
      style={{ borderColor: 'rgba(255, 255, 255, 0.05)', backgroundColor: '#050818' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Tools + Resources grid: MBA first, other exams after */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2 text-sm text-slate-500">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t"
          style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}
        >
          <div className="flex items-center gap-2 opacity-50">
            <GraduationCap className="w-6 h-6" style={{ color: '#F59E0B' }} />
            <span className="text-lg font-bold tracking-tight text-white">EduNext</span>
          </div>

          <div className="text-xs text-slate-600">
            © 2026 EduNext Platforms. All data 100% private.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
