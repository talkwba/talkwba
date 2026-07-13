import type { MetadataRoute } from 'next';
import { articles } from '@/data/articles';
const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://talkwba.co.uk';
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: base, lastModified: new Date(), changeFrequency: 'hourly', priority: 1 }, ...['news', 'transfers', 'matchday', 'academy', 'about'].map(path => ({ url: `${base}/${path}`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.7 })), ...articles.map(article => ({ url: `${base}/news/${article.slug}`, lastModified: new Date(article.updatedAt || article.publishedAt), changeFrequency: 'weekly' as const, priority: 0.8 }))]; }
