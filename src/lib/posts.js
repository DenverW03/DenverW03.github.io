import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const postsDirectory = path.join(process.cwd(), 'posts');
const WORDS_PER_MINUTE = 220;

// Accepts "DD/MM/YYYY" (the original format) or ISO "YYYY-MM-DD".
function parseDate(value) {
  if (value instanceof Date) return value;
  const str = String(value ?? '').trim();
  const dmy = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dmy) return new Date(Date.UTC(+dmy[3], +dmy[2] - 1, +dmy[1]));
  const parsed = new Date(str);
  return isNaN(parsed) ? new Date(0) : parsed;
}

function toIsoDate(date) {
  return date.toISOString().slice(0, 10);
}

function readPostFile(filename) {
  const slug = filename.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(postsDirectory, filename), 'utf8');
  const { data, content } = matter(raw);
  const date = parseDate(data.date);
  const words = content.split(/\s+/).filter(Boolean).length;
  const tags = Array.isArray(data.tags)
    ? data.tags
    : typeof data.tags === 'string'
      ? data.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? '',
    tags,
    date: toIsoDate(date),
    timestamp: date.getTime(),
    words,
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    content,
  };
}

function postFilenames() {
  return fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));
}

// All posts, newest first. Metadata only (no rendered HTML).
export function getAllPosts() {
  return postFilenames()
    .map(readPostFile)
    .map(({ content, ...meta }) => meta)
    .sort((a, b) => b.timestamp - a.timestamp);
}

export function getAllSlugs() {
  return postFilenames().map((f) => f.replace(/\.md$/, ''));
}

// A single post with its markdown rendered to HTML.
export async function getPost(slug) {
  const { content, ...meta } = readPostFile(`${slug}.md`);
  const processed = await remark().use(html).process(content);
  return { ...meta, html: processed.toString() };
}
