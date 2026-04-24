import { Article, GhostPost, University, Category } from '@/types';

// Map a Ghost post to our internal Article type.
// Add custom logic here as your Ghost setup grows (e.g. custom fields, tags → university).
export function ghostPostToArticle(post: GhostPost): Article {
  const universityTag = post.tags.find((t) =>
    ['unam', 'ipn', 'uam'].includes(t.slug)
  );
  const university: University = universityTag
    ? (universityTag.name.toUpperCase() as University)
    : 'General';

  const categoryTag = post.tags.find((t) =>
    ['matematicas', 'metodologia', 'espanol', 'historia', 'ciencias'].includes(t.slug)
  );
  const categoryMap: Record<string, Category> = {
    matematicas: 'Matemáticas',
    metodologia: 'Metodología',
    espanol: 'Español',
    historia: 'Historia',
    ciencias: 'Ciencias',
  };
  const category: Category = categoryTag
    ? categoryMap[categoryTag.slug] ?? 'General'
    : 'General';

  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt ?? '',
    content: post.html,
    coverImage: post.feature_image ?? undefined,
    author: {
      id: post.primary_author.id,
      name: post.primary_author.name,
      bio: post.primary_author.bio ?? '',
      avatar: post.primary_author.profile_image ?? undefined,
      role: 'Colaborador',
    },
    university,
    category,
    tags: post.tags.map((t) => t.name),
    publishedAt: post.published_at,
    readingTime: post.reading_time,
    isPremium: post.custom_template === 'premium',
    isFeatured: post.featured,
  };
}
