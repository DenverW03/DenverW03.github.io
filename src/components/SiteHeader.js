import Link from 'next/link';
import site from '@/data/site';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="site-logo">~/{site.name}</Link>
      <nav aria-label="Main" className="site-nav">
        <Link href="/blog">posts</Link>
        <Link href="/projects">projects</Link>
        <Link href="/about">about</Link>
        <a href={site.github}>github ↗</a>
        <a href="/feed.xml">rss</a>
      </nav>
    </header>
  );
}
