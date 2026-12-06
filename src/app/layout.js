import { DM_Serif_Display, Zilla_Slab, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import site from '@/data/site';

const display = DM_Serif_Display({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const body = Zilla_Slab({ subsets: ['latin'], weight: ['400', '600'], style: ['normal', 'italic'], variable: '--font-body' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '600'], style: ['normal', 'italic'], variable: '--font-mono' });

export const metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <div className="page">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
