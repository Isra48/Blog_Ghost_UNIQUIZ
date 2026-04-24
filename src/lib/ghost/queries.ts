/**
 * Unified data layer — reads from Ghost when configured, falls back to mock data.
 * Swap to Ghost by setting GHOST_URL + GHOST_CONTENT_API_KEY in .env.local.
 */

import { Article, University } from '@/types';
import {
  ARTICLES,
  getArticleBySlug,
  getFeaturedArticles,
  getArticlesByUniversity,
  getArticlesByCategory,
} from '@/data/articles';
import { isGhostConfigured, fetchGhostPosts, fetchGhostPostBySlug } from './client';
import { ghostPostToArticle } from './transform';

export async function queryFeaturedArticles(): Promise<Article[]> {
  if (isGhostConfigured()) {
    const data = await fetchGhostPosts({ filter: 'featured:true', limit: 6 });
    return data.posts.map(ghostPostToArticle);
  }
  return getFeaturedArticles();
}

export async function queryAllArticles(options: {
  filter?: string;
  page?: number;
  limit?: number;
} = {}): Promise<{ articles: Article[]; total: number }> {
  if (isGhostConfigured()) {
    const data = await fetchGhostPosts({
      page: options.page ?? 1,
      limit: options.limit ?? 10,
      filter: options.filter,
    });
    return {
      articles: data.posts.map(ghostPostToArticle),
      total: data.meta.pagination.total,
    };
  }

  const filtered = options.filter
    ? getArticlesByCategory(options.filter)
    : ARTICLES;

  const page = options.page ?? 1;
  const limit = options.limit ?? 10;
  const start = (page - 1) * limit;

  return {
    articles: filtered.slice(start, start + limit),
    total: filtered.length,
  };
}

export async function queryArticleBySlug(slug: string): Promise<Article | null> {
  if (isGhostConfigured()) {
    const post = await fetchGhostPostBySlug(slug);
    return post ? ghostPostToArticle(post) : null;
  }
  return getArticleBySlug(slug) ?? null;
}

export async function queryArticlesByUniversity(university: University): Promise<Article[]> {
  if (isGhostConfigured()) {
    const data = await fetchGhostPosts({
      filter: `tags.slug:${university.toLowerCase()}`,
      limit: 20,
    });
    return data.posts.map(ghostPostToArticle);
  }
  return getArticlesByUniversity(university);
}

export function queryAllSlugs(): string[] {
  if (isGhostConfigured()) {
    // In a real app, fetch from Ghost at build time via generateStaticParams
    return ARTICLES.map((a) => a.slug);
  }
  return ARTICLES.map((a) => a.slug);
}
