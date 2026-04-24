/**
 * Ghost Content API client.
 * Set GHOST_URL and GHOST_CONTENT_API_KEY in .env.local to activate.
 * While those vars are absent the app runs entirely on mock data from src/data/articles.ts.
 */

const GHOST_URL = process.env.GHOST_URL ?? '';
const GHOST_API_KEY = process.env.GHOST_CONTENT_API_KEY ?? '';
const GHOST_API_VERSION = 'v5.0';

export const isGhostConfigured = (): boolean =>
  Boolean(GHOST_URL && GHOST_API_KEY);

async function ghostFetch<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  if (!isGhostConfigured()) {
    throw new Error('Ghost is not configured — using mock data');
  }

  const query = new URLSearchParams({
    key: GHOST_API_KEY,
    ...params,
  });

  const url = `${GHOST_URL}/ghost/api/content/${endpoint}/?${query}`;

  const res = await fetch(url, {
    next: {
      // ISR: revalidate Ghost content every hour in production
      revalidate: process.env.NODE_ENV === 'production' ? 3600 : 0,
      tags: ['ghost-content'],
    },
  });

  if (!res.ok) {
    throw new Error(`Ghost API error ${res.status}: ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

export interface GhostPostsResponse {
  posts: import('@/types').GhostPost[];
  meta: {
    pagination: {
      total: number;
      page: number;
      limit: number;
      pages: number;
    };
  };
}

export async function fetchGhostPosts(options: {
  page?: number;
  limit?: number;
  filter?: string;
  include?: string;
}): Promise<GhostPostsResponse> {
  const params: Record<string, string> = {
    include: options.include ?? 'tags,authors',
    page: String(options.page ?? 1),
    limit: String(options.limit ?? 10),
  };

  if (options.filter) params.filter = options.filter;

  return ghostFetch<GhostPostsResponse>('posts', params);
}

export async function fetchGhostPostBySlug(slug: string): Promise<import('@/types').GhostPost | null> {
  try {
    const data = await ghostFetch<GhostPostsResponse>('posts', {
      filter: `slug:${slug}`,
      include: 'tags,authors',
      limit: '1',
    });
    return data.posts[0] ?? null;
  } catch {
    return null;
  }
}
