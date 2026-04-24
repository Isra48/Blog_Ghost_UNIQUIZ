import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, Lock } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES, getArticleBySlug, getRelatedArticles } from '@/data/articles';
import { formatDate, renderMarkdown } from '@/lib/utils';

// ISR: revalidate individual articles every hour
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) return { title: 'Artículo no encontrado' };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      tags: article.tags,
      ...(article.coverImage && { images: [{ url: article.coverImage }] }),
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) notFound();

  const related = getRelatedArticles(article.relatedSlugs ?? []).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-text-primary transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        Volver al blog
      </Link>

      {/* Header */}
      <header className="mb-10">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          <span className="rounded-chip bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
            {article.university}
          </span>
          <span className="rounded-chip bg-white/5 px-3 py-1 text-xs text-muted">
            {article.category}
          </span>
          {article.isPremium && (
            <span className="flex items-center gap-1 rounded-chip bg-bg border border-border px-3 py-1 text-xs font-semibold text-accent">
              <Lock size={10} />
              Premium
            </span>
          )}
        </div>

        <h1 className="font-display text-3xl font-bold text-text-primary sm:text-4xl leading-tight">
          {article.title}
        </h1>

        <p className="mt-4 text-base text-muted leading-relaxed">
          {article.excerpt}
        </p>

        {/* Meta */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted border-t border-border pt-5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-2 font-bold text-xs text-text-primary uppercase">
              {article.author.name[0]}
            </div>
            <div>
              <p className="text-xs text-text-primary font-medium">{article.author.name}</p>
              <p className="text-xs text-muted">{article.author.role}</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5">
            <Calendar size={13} />
            {formatDate(article.publishedAt)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            {article.readingTime} min de lectura
          </span>
        </div>
      </header>

      {/* Cover image */}
      {article.coverImage && (
        <div className="mb-10 overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full object-cover max-h-96"
          />
        </div>
      )}

      {/* Content */}
      <div
        className="prose-dark"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(article.content) }}
      />

      {/* Tags */}
      <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-8">
        {article.tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog?filter=${encodeURIComponent(tag)}`}
            className="rounded-chip bg-white/5 px-3 py-1 text-xs text-muted hover:bg-white/10 hover:text-text-primary transition-colors"
          >
            #{tag}
          </Link>
        ))}
      </div>

      {/* Author bio */}
      <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-surface-2 font-bold text-lg text-text-primary uppercase">
            {article.author.name[0]}
          </div>
          <div>
            <p className="font-display font-bold text-text-primary">{article.author.name}</p>
            <p className="text-xs text-accent mb-2">{article.author.role}</p>
            <p className="text-sm text-muted leading-relaxed">{article.author.bio}</p>
          </div>
        </div>
      </div>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display text-xl font-bold text-text-primary mb-6">
            También te puede interesar
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((rel) => (
              <ArticleCard key={rel.slug} article={rel} size="sm" />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
