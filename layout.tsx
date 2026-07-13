import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://talkwba.co.uk';
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: 'TalkWBA | Independent West Bromwich Albion News', template: '%s | TalkWBA' }, description: 'Breaking West Bromwich Albion news, transfer updates, matchday coverage and more.', openGraph: { type: 'website', siteName: 'TalkWBA', title: 'TalkWBA | Independent West Bromwich Albion News', description: 'Breaking WBA news, transfers and club updates.' }, twitter: { card: 'summary_large_image', title: 'TalkWBA', description: 'Independent West Bromwich Albion news.' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className="font-sans"><Header />{children}<Footer /></body></html>; }
