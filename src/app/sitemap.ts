import { MetadataRoute } from 'next';
import { getAllBlogs } from '@/app/lib/blogs';
import { getAllNews } from '@/app/lib/news';
import { getMagazineArticles } from '@/app/lib/magazine';
import { CAT_PERCENTILES, isMbaBlog } from '../../lib/mbaLinks';
import { cityPercentileParams } from '../../lib/catCityPages';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.getedunext.com';

  // 1. Static Pages (Main Domain)
  // MBA (CAT/XAT/CMAT) is the core of the site, so its hubs and tools carry the
  // highest priority. Other exams stay listed and indexed at a lower priority.
  const page = (path: string, priority: number, changeFrequency: 'daily' | 'weekly' | 'monthly' = 'weekly') =>
    ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency, priority });

  const mbaPages: MetadataRoute.Sitemap = [
    page('', 1.0, 'daily'),
    page('/iim-cutoff', 0.95),
    page('/cat-college-predictor', 0.95),
    page('/cat-percentile-predictor', 0.95),
    page('/forms-and-deadlines/mba', 0.95, 'daily'),
    page('/mba-forms', 0.9, 'daily'),
    page('/application-forms-2027', 0.95, 'daily'),
    page('/cat-admit-card', 0.9, 'daily'),
    page('/xat-score-calculator-2026', 0.9),
    page('/mba-colleges-by-cat-percentile', 0.9),
    ...CAT_PERCENTILES.map((p) => page(`/mba-colleges-by-cat-percentile/${p}`, 0.9)),
    ...cityPercentileParams().map((c) => page(`/mba-colleges-by-cat-percentile/${c.percentile}/${c.city}`, 0.85)),
    page('/college/first-bridge-business-school-gurgaon', 0.9, 'monthly'),
  ];

  const otherPages: MetadataRoute.Sitemap = [
    page('/blogs', 0.8, 'daily'),
    page('/news', 0.7, 'daily'),
    page('/magazine', 0.7, 'daily'),
    page('/lms', 0.6),
    page('/neet-score-calculator', 0.7),
    page('/jee-score-calculator', 0.6),
    page('/neet-call-predictor', 0.6),
    page('/forms-and-deadlines/jee', 0.6),
    page('/forms-and-deadlines/cuet', 0.6),
    page('/forms-and-deadlines/law', 0.6),
    page('/forms-and-deadlines/ipm', 0.6),
  ];

  const staticPages = [...mbaPages, ...otherPages];

  // 2. Blog Pages
  // (prep. and test. subdomains were removed: a sitemap should only list URLs on
  // its own host. Give each subdomain its own sitemap in its own project.)
  const blogs = await getAllBlogs();
  const blogUrls = blogs.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: new Date(post.lastModified || post.date),
    changeFrequency: 'weekly' as const,
    priority: isMbaBlog(post.slug, post.tags) ? 0.9 : 0.6,
  }));

  // 5. News Pages
  const news = await getAllNews(undefined, 1000);
  const newsUrls = news.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: new Date(article.published_at || article.created_at || new Date()),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 6. Magazine Pages
  const magazine = await getMagazineArticles(undefined, 1000);
  const magazineUrls = magazine.map((article) => ({
    url: `${baseUrl}/magazine/${article.slug}`,
    lastModified: new Date(article.published_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...blogUrls,
    ...magazineUrls,
    ...newsUrls
  ];
}
