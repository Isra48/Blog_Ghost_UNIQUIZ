export type University = 'UNAM' | 'IPN' | 'UAM' | 'General';

export type Category =
  | 'Matemáticas'
  | 'Metodología'
  | 'Español'
  | 'Historia'
  | 'Ciencias'
  | 'General';

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar?: string;
  role: string;
  social?: {
    twitter?: string;
    linkedin?: string;
  };
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  author: Author;
  university: University;
  category: Category;
  tags: string[];
  publishedAt: string;
  readingTime: number;
  isPremium: boolean;
  isFeatured: boolean;
  relatedSlugs?: string[];
}

// Ghost CMS types — ready to wire up when GHOST_URL + GHOST_CONTENT_API_KEY are set
export interface GhostPost {
  id: string;
  uuid: string;
  title: string;
  slug: string;
  html: string;
  excerpt: string | null;
  feature_image: string | null;
  featured: boolean;
  published_at: string;
  reading_time: number;
  tags: Array<{ name: string; slug: string }>;
  primary_author: {
    id: string;
    name: string;
    bio: string | null;
    profile_image: string | null;
  };
  custom_template?: string;
}

export interface FilterState {
  university: string;
  category: string;
  search: string;
  page: number;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  pages: number;
}
