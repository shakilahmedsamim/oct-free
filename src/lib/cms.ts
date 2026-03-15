import matter from 'gray-matter';
import { Buffer } from 'buffer';

// Polyfill Buffer for gray-matter in browser
if (typeof window !== 'undefined' && !window.Buffer) {
  window.Buffer = Buffer;
}

export interface PageData {
  title: string;
  description: string;
  serviceType: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  image?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCTAPrimary: string;
  heroCTASecondary: string;
  problemTitle: string;
  problemBody: string;
  painPoints: string[];
  solutionTitle: string;
  solutionBody: string;
  stepsTitle: string;
  steps: { title: string; description: string }[];
  benefitsTitle: string;
  benefits: { title: string; description: string }[];
  comparisonTitle: string;
  comparison: { without: string[]; with: string[] };
  stats: { label: string; value: string }[];
  testimonials: { quote: string; author: string; role: string }[];
  useCasesTitle: string;
  useCases: string[];
  finalCTATitle: string;
  finalCTABody: string;
  finalCTAPrimary: string;
  finalCTASecondary: string;
  urgencyLine: string;
  faq?: { question: string; answer: string }[];
  body: string;
}

export interface BlogData {
  title: string;
  date: string;
  description: string;
  image?: string;
  body: string;
  slug: string;
}

// Use import.meta.glob to get all markdown files
const pageFiles = import.meta.glob('/content/pages/*.md', { query: '?raw', import: 'default' });
const blogFiles = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default' });

export async function getAllPages(): Promise<PageData[]> {
  const pages: PageData[] = [];
  
  for (const path in pageFiles) {
    const content = await pageFiles[path]() as string;
    const { data, content: body } = matter(content);
    pages.push({
      ...(data as any),
      body,
      slug: data.slug || path.split('/').pop()?.replace('.md', '') || '',
    });
  }
  
  return pages;
}

export async function getPageBySlug(slug: string): Promise<PageData | null> {
  const pages = await getAllPages();
  return pages.find(p => p.slug === slug) || null;
}

export async function getAllBlogPosts(): Promise<BlogData[]> {
  const posts: BlogData[] = [];
  
  for (const path in blogFiles) {
    const content = await blogFiles[path]() as string;
    const { data, content: body } = matter(content);
    const slug = path.split('/').pop()?.replace('.md', '') || '';
    posts.push({
      ...(data as any),
      body,
      slug,
    });
  }
  
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogPostBySlug(slug: string): Promise<BlogData | null> {
  const posts = await getAllBlogPosts();
  return posts.find(p => p.slug === slug) || null;
}
