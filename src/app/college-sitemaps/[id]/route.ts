import { supabase } from '../../../../lib/supabase';
import { NextRequest, NextResponse } from 'next/server';
import { isIndexableCollege, isIndexableSection, hasData } from '../../../../lib/collegeIndexing';
import { isManagementCollege } from '../../../../lib/collegeSeo';

const baseUrl = 'https://www.getedunext.com';
const CHUNK_SIZE = 500;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const chunkIndex = parseInt(id.replace('.xml', ''));

    if (isNaN(chunkIndex) || chunkIndex < 0) {
      return new NextResponse('Invalid sitemap index', { status: 400 });
    }

    const from = chunkIndex * CHUNK_SIZE;
    const to = from + CHUNK_SIZE - 1;

    // Lightweight select: only the columns needed to build URLs + decide which
    // high-value subpages to include. (microsite_data is intentionally NOT
    // fetched — it is a huge blob and caused 500s / timeouts; its data is
    // already duplicated in these top-level columns.)
    const { data: colleges, error } = await supabase
      .from('college_microsites')
      .select('slug, college_name, updated_at, fees, admission, cutoff, placement')
      .order('id', { ascending: true })
      .range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      return new NextResponse(`Supabase error: ${error.message}`, { status: 500 });
    }

    // Return empty valid sitemap instead of 404 for out-of-range chunks
    if (!colleges || colleges.length === 0) {
      const emptyXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`;
      return new NextResponse(emptyXml, {
        headers: {
          'Content-Type': 'application/xml',
          'Cache-Control': 's-maxage=86400, stale-while-revalidate=3600',
        },
      });
    }

    // Colleges without real data are noindexed (lib/collegeIndexing.ts), so they
    // are left out here too. A sitemap must only list pages we want indexed.
    const urls = colleges.filter((college: any) => isIndexableCollege(college)).flatMap((college: any) => {
      const lastMod = new Date(college.updated_at || new Date()).toISOString();
      // B-schools (the site's focus) rank above other colleges.
      const mba = isManagementCollege(college.slug, college.college_name);

      // Main page + subpages that have data. ranking / contact are always
      // noindex; reviews is listed for B-schools with fee or placement data
      // (verdict, ROI, pros and cons from lib/mbaReviews.ts). (The old check used `courses`, which is the placeholder
      // "See Fees Section" on every row, so empty fee pages were all listed.)
      const activePaths = [
        { path: '', show: true },
        { path: '/course-and-fees', show: isIndexableSection(college, 'course-and-fees') },
        { path: '/admission', show: isIndexableSection(college, 'admission') },
        { path: '/cutoff', show: isIndexableSection(college, 'cutoff') },
        { path: '/placement', show: isIndexableSection(college, 'placement') },
        { path: '/reviews', show: mba && (hasData(college.fees) || hasData(college.placement)) },
      ].filter(item => item.show);

      return activePaths.map(({ path }) => {
        const safeSlug = college.slug.replace(/&/g, '&amp;');
        const safePath = path.replace(/&/g, '&amp;');

        return `
        <url>
          <loc>${baseUrl}/college/${safeSlug}${safePath}</loc>
          <lastmod>${lastMod}</lastmod>
          <changefreq>monthly</changefreq>
          <priority>${mba ? (path === '' ? '1.0' : '0.8') : (path === '' ? '0.7' : '0.5')}</priority>
        </url>`;
      });
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('')}
</urlset>`;

    return new NextResponse(xml, {
      headers: {
        'Content-Type': 'application/xml',
        'Cache-Control': 's-maxage=86400, stale-while-revalidate=3600',
      },
    });

  } catch (err) {
    console.error('Sitemap route error:', err);
    return new NextResponse(`Server error: ${err}`, { status: 500 });
  }
}
