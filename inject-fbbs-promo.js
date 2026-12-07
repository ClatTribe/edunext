#!/usr/bin/env node
/**
 * inject-fbbs-promo.js  (v2 — strict keyword matching)
 *
 * Adds the FBBSPromoCard component ONLY to pages that are specifically
 * about MBA / CAT / XAT / PGDM / management admissions.
 *
 * Run from ~/eduportal:
 *   node inject-fbbs-promo.js
 *
 * Safe to re-run — skips files that already contain FBBSPromoCard.
 */

const fs   = require('fs');
const path = require('path');

// ─── CONFIG ──────────────────────────────────────────────────────────────────

const PROJECT_ROOT = process.cwd();
const SRC_DIR      = path.join(PROJECT_ROOT, 'src');

// FILE PATH must contain one of these substrings (after lowercasing).
// Only pages explicitly about MBA / management get matched by path.
const PATH_KEYWORDS = [
  '/mba', 'mba/', 'mba-',
  '/pgdm', 'pgdm/', 'pgdm-',
  '/cat-', '/cat/', 'cat-exam', 'cat-preparation',
  '/xat-', '/xat/', 'xat-exam',
  '/mat-', '/mat/', 'mat-exam',
  '/cmat', '/snap-', '/snap/',
  '/management-college', '/management-entrance',
  '/business-school',
  '/mba-college', '/top-mba',
];

// PAGE CONTENT must contain ALL of these (at least one from each group).
// Group A: clearly an MBA/CAT/XAT topic page
const CONTENT_GROUP_A = [
  'MBA', 'PGDM', 'CAT Exam', 'XAT Exam', 'MAT Exam',
  'CMAT', 'SNAP Exam', 'Common Admission Test',
  'management entrance', 'Business Administration',
  'Post Graduate Diploma in Management',
  'IIM Admission', 'B-School',
];

// Group B: confirms it's a college/exam page (not just a blog mention)
const CONTENT_GROUP_B = [
  'admission', 'Admission', 'eligibility', 'Eligibility',
  'cutoff', 'Cutoff', 'application', 'Application',
  'college', 'College', 'exam', 'Exam', 'university', 'University',
];

// The import line
const IMPORT_LINE = `import FBBSPromoCard from '@/components/FBBSPromoCard';`;

// JSX tag
const JSX_TAG = `      {/* FBBS Partnership Banner — EduNext Partner */}\n      <FBBSPromoCard />`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function walkDir(dir, ext) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      results = results.concat(walkDir(full, ext));
    } else if (full.endsWith(ext)) {
      results.push(full);
    }
  }
  return results;
}

function isMbaPage(filePath, content) {
  const lowerPath = filePath.toLowerCase();

  // 1. Must be a page.tsx file
  if (!filePath.endsWith('page.tsx')) return false;

  // 2. Path match OR content match (strictly)
  const pathMatch = PATH_KEYWORDS.some(kw => lowerPath.includes(kw));

  // 3. Content match — must have at least one from Group A AND one from Group B
  const hasGroupA = CONTENT_GROUP_A.some(kw => content.includes(kw));
  const hasGroupB = CONTENT_GROUP_B.some(kw => content.includes(kw));
  const contentMatch = hasGroupA && hasGroupB;

  return pathMatch || contentMatch;
}

function findInsertionPoint(content) {
  // 1. Before closing </section> near end of file
  const sectionClose = content.lastIndexOf('</section>');
  if (sectionClose !== -1) return sectionClose;

  // 2. Before the last </div> that closes a main return block
  const pattern = /(\n\s{2,4}<\/div>\n\s{0,2}\);)/g;
  let match, lastMatch = null;
  while ((match = pattern.exec(content)) !== null) lastMatch = match;
  if (lastMatch) return lastMatch.index;

  // 3. Fallback: before `\n  );\n}` at end of file
  const fallback = content.lastIndexOf('\n  );\n}');
  if (fallback !== -1) return fallback + 1;

  return -1;
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

const allTsx  = walkDir(SRC_DIR, '.tsx');
let   patched = 0;
let   skippedAlready = 0;
let   skippedNoMatch = 0;
let   failed  = 0;

console.log(`\n🔍  Scanning ${allTsx.length} TSX files for MBA/CAT/XAT pages…\n`);
console.log('Pages matched:\n');

for (const filePath of allTsx) {
  if (!filePath.endsWith('page.tsx')) continue;

  const original = fs.readFileSync(filePath, 'utf8');
  const relPath  = path.relative(PROJECT_ROOT, filePath);

  // Skip already patched
  if (original.includes('FBBSPromoCard')) {
    console.log(`⏭   SKIP (already patched): ${relPath}`);
    skippedAlready++;
    continue;
  }

  // Skip non-MBA pages
  if (!isMbaPage(filePath, original)) {
    skippedNoMatch++;
    continue;
  }

  // Find insertion point
  const insertAt = findInsertionPoint(original);
  if (insertAt === -1) {
    console.log(`⚠️   SKIP (no insertion point): ${relPath}`);
    failed++;
    continue;
  }

  // Add import after last import line
  let updated = original;
  const lastImportIdx = updated.lastIndexOf('\nimport ');
  if (lastImportIdx !== -1) {
    const endOfLine = updated.indexOf('\n', lastImportIdx + 1);
    updated =
      updated.slice(0, endOfLine + 1) +
      IMPORT_LINE + '\n' +
      updated.slice(endOfLine + 1);
  } else {
    updated = IMPORT_LINE + '\n' + updated;
  }

  // Re-find insertion after import was added
  const newInsertAt = findInsertionPoint(updated);
  if (newInsertAt === -1) {
    console.log(`⚠️   SKIP (no insertion point post-import): ${relPath}`);
    failed++;
    continue;
  }

  // Inject JSX tag
  updated =
    updated.slice(0, newInsertAt) +
    '\n' + JSX_TAG + '\n' +
    updated.slice(newInsertAt);

  try {
    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(`✅  PATCHED: ${relPath}`);
    patched++;
  } catch (err) {
    console.log(`❌  ERROR writing ${relPath}: ${err.message}`);
    failed++;
  }
}

// ─── SUMMARY ─────────────────────────────────────────────────────────────────

console.log('\n' + '='.repeat(60));
console.log('📊  FBBS PROMO INJECTION SUMMARY');
console.log('='.repeat(60));
console.log(`✅  Patched         : ${patched} pages`);
console.log(`⏭   Already patched : ${skippedAlready} pages`);
console.log(`🔵  Not MBA/CAT/XAT : ${skippedNoMatch} pages (correctly skipped)`);
console.log(`⚠️   Failed          : ${failed} pages (manual review needed)`);
console.log('='.repeat(60));

if (patched === 0 && skippedAlready === 0) {
  console.log(`
ℹ️  No MBA/CAT/XAT pages found in this project.
   This codebase may not have dedicated management-exam pages yet.

   To manually add the promo, import FBBSPromoCard into any page and drop:
   <FBBSPromoCard />
   anywhere in the JSX.
  `);
} else {
  console.log(`
📁  Next: run  npm run dev  and spot-check the patched pages.
  `);
}
