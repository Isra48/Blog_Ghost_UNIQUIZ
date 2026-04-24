import Link from 'next/link';
import { Lock, Clock, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';
import { Article } from '@/types';
import { formatDate } from '@/lib/utils';

interface ArticleCardProps {
  article: Article;
  size?: 'sm' | 'lg';
}

export default function ArticleCard({ article, size = 'sm' }: ArticleCardProps) {
  const isLarge = size === 'lg';

  return (
    <Link
      href={`/blog/${article.slug}`}
      className={clsx(
        'group relative flex flex-col rounded-card bg-surface border border-border overflow-hidden',
        'transition-transform duration-200 hover:scale-[1.02]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
      )}
    >
      {/* Cover image / placeholder */}
      <div
        className={clsx(
          'relative flex-shrink-0 w-full bg-surface-2 overflow-hidden',
          isLarge ? 'h-56' : 'h-40'
        )}
      >
        {article.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.coverImage}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">
              {article.university} · {article.category}
            </span>
          </div>
        )}

        {/* Premium badge */}
        {article.isPremium && (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-chip bg-bg/80 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-accent">
            <Lock size={10} />
            Premium
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 gap-3">
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="rounded-chip bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
            {article.university}
          </span>
          <span className="rounded-chip bg-white/5 px-2.5 py-0.5 text-xs text-muted">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h3
          className={clsx(
            'font-display font-bold text-text-primary leading-snug line-clamp-2',
            'group-hover:text-accent transition-colors duration-200',
            isLarge ? 'text-xl' : 'text-base'
          )}
        >
          {article.title}
        </h3>

        {/* Excerpt — only on large */}
        {isLarge && (
          <p className="text-sm text-muted leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        )}

        {/* Footer */}
        <div className="mt-auto flex items-center gap-2 text-xs text-muted">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-2 font-semibold text-[10px] text-text-primary uppercase">
            {article.author.name[0]}
          </div>
          <span className="truncate">{article.author.name}</span>
          <span className="ml-auto flex items-center gap-1 flex-shrink-0">
            <Clock size={10} />
            {article.readingTime} min
          </span>
          <span className="flex items-center gap-1 flex-shrink-0">
            <BookOpen size={10} />
            {formatDate(article.publishedAt)}
          </span>
        </div>
      </div>
    </Link>
  );
}
