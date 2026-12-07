#!/usr/bin/env node
/**
 * patch-mba-pages.js
 *
 * Manually patches the 13 MBA/CAT/XAT pages that inject-fbbs-promo.js
 * couldn't auto-inject (no insertion point found).
 *
 * Run from ~/edunext:
 *   node patch-mba-pages.js
 */

const fs   = require('fs');
const path = require('path');

const PROJECT_ROOT = process.cwd();

// The 13 pages that need manual patching
const TARGET_FILES = [
  'src/app/cat-admit-card/page.tsx',
  'src/app/cat-college-predictor/page.tsx',
  'src/app/college/[slug]/admission/page.tsx',
  'src/app/college/[slug]/cutoff/page.tsx',
  'src/app/exams-and-deadline/page.tsx',
  'src/app/find-scholarships/page.tsx',
  'src/app/iim-cutoff/page.tsx',
  'src/app/mba-colleges-by-cat-percentile/[percentile]/page.tsx',
  'src/app/mba-colleges-by-cat-percentile/page.tsx',
  'src/app/mba-forms/[slug]/page.tsx',
  'src/app/mba-forms/page.tsx',
  'src/app/profile/page.tsx',
  'src/app/xat-score-calculator-2026/result/page.tsx',
];

const IMPORT_LINE = `import FBBSPromoCard from '@/components/FBBSPromoCard';`;
const JSX_TAG     = `      {/* FBBS Partnership Banner */}\n      <FBBSPromoCard />`;

/**
 * More aggressive insertion: finds the LAST closing JSX tag before the
 * function/component closes. Strategy:
 *  1. Find last </section>
 *  2. Find last </main>
 *  3. Find last </div> that is followed eventually by ); or return at end
 *  4. Find last </ tag of any kind
 */
function findInsertionPoint(content) {
  // Try section or main close
  for (const tag of ['</section>', '</main>']) {
    const idx = content.lastIndexOf(tag);
    if (idx !== -1) return idx;
  }

  // Find last </div> that sits before the closing of a return block.
  // Look for </div> then some whitespace then ); or just ) then \n}
  const divMatches = [...content.matchAll(/<\/div>/g)];
  if (divMatches.length > 0) {
    // Use the second-to-last </div> as insertion point (last one is the wrapper)
    const target = divMatches.length >= 2
      ? divMatches[divMatches.length - 2]
      : divMatches[divMatches.length - 1];
    if (target) return target.index;
  }

  // Last resort: before `\n}` at very end of file
  const lastBrace = content.lastIndexOf('\n}');
  if (lastBrace !== -1) return lastBrace;

  return -1;
}

let patched = 0, skipped = 0, failed = 0;

console.log('\n🔧  Patching MBA/CAT/XAT pages (targeted)…\n');

for (const rel of TARGET_FILES) {
  const filePath = path.join(PROJECT_ROOT, rel);

  if (!fs.existsSync(filePath)) {
    console.log(`⚠️   NOT FOUND: ${rel}`);
    failed++;
    continue;
  }

  const original = fs.readFileSync(filePath, 'utf8');

  if (original.includes('FBBSPromoCard')) {
    console.log(`⏭   SKIP (already patched): ${rel}`);
    skipped++;
    continue;
  }

  const insertAt = findInsertionPoint(original);
  if (insertAt === -1) {
    console.log(`❌  NO INSERTION POINT: ${rel}`);
    failed++;
    continue;
  }

  // Add import after last existing import line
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
  const newInsert = findInsertionPoint(updated);
  if (newInsert === -1) {
    console.log(`❌  NO INSERTION POINT (post-import): ${rel}`);
    failed++;
    continue;
  }

  // Inject JSX
  updated =
    updated.slice(0, newInsert) +
    '\n' + JSX_TAG + '\n' +
    updated.slice(newInsert);

  try {
    fs.writeFileSync(filePath, updated, 'utf8');
    console.log(`✅  PATCHED: ${rel}`);
    patched++;
  } catch (err) {
    console.log(`❌  ERROR: ${rel} — ${err.message}`);
    failed++;
  }
}

console.log('\n' + '='.repeat(60));
console.log(`✅  Patched   : ${patched}`);
console.log(`⏭   Skipped   : ${skipped}`);
console.log(`❌  Failed    : ${failed}`);
console.log('='.repeat(60));

if (patched > 0) {
  console.log(`
Next steps:
  cd ~/edunext
  git add -A
  git commit -m "feat: add FBBS promo to MBA/IIM/CAT pages"
  git push origin main
  `);
}
