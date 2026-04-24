'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import { useDebouncedCallback } from 'use-debounce';
import ArticleCard from '@/components/ArticleCard';
import FilterChips from '@/components/FilterChips';
import FeaturedCarousel from '@/components/FeaturedCarousel';
import { ArticleCardSkeleton } from '@/components/ui/Skeleton';
import { ARTICLES, FILTER_OPTIONS, getRecentArticles, getArticlesByCategory } from '@/data/articles';
import { Article } from '@/types';

const PAGE_SIZE = 6;

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState('Todo');
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCount, setDisplayCount] = useState(PAGE_SIZE);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>(ARTICLES);
  const [isFiltering, setIsFiltering] = useState(false);

  const recent = getRecentArticles(6);

  // Debounced filter: 300ms wait — avoids hammering the filter on every keystroke
  const applyFilters = useDebouncedCallback(
    (filter: string, query: string) => {
      let result = getArticlesByCategory(filter);

      if (query.trim()) {
        const q = query.toLowerCase();
        result = result.filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            a.excerpt.toLowerCase().includes(q) ||
            a.tags.some((t) => t.toLowerCase().includes(q))
        );
      }

      setFilteredArticles(result);
      setDisplayCount(PAGE_SIZE);
      setIsFiltering(false);
    },
    300
  );

  const handleFilterChange = useCallback(
    (filter: string) => {
      setActiveFilter(filter);
      setIsFiltering(true);
      applyFilters(filter, searchQuery);
    },
    [searchQuery, applyFilters]
  );

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const q = e.target.value;
      setSearchQuery(q);
      setIsFiltering(true);
      applyFilters(activeFilter, q);
    },
    [activeFilter, applyFilters]
  );

  const handleLoadMore = () => setDisplayCount((c) => c + PAGE_SIZE);

  const visible = filteredArticles.slice(0, displayCount);
  const hasMore = displayCount < filteredArticles.length;

  return (
    <>
      {/* ── Header ── */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h1 className="type-display text-text-primary">
            El blog que <span className="text-accent">sí te prepara</span>
          </h1>
          <p className="mt-3 type-body text-muted max-w-xl">
            Artículos escritos por docentes y estudiantes que ya entraron.
            Sin relleno, con estrategia.
          </p>
        </div>
      </section>

      {/* ── Carousel ── */}
      {recent.length > 0 && (
        <section className="w-full px-4 pt-8 pb-4 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-360">
            <p className="type-label text-muted mb-4">Lo más reciente</p>
            <FeaturedCarousel articles={recent} />
          </div>
        </section>
      )}

      {/* ── Filter + Grid ── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search + filter bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />
            <input
              type="search"
              placeholder="Buscar artículos…"
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full rounded-chip border border-border bg-surface py-2.5 pl-9 pr-4 text-sm text-text-primary placeholder:text-muted outline-none focus:border-accent transition-colors"
            />
          </div>
          <FilterChips
            options={FILTER_OPTIONS}
            active={activeFilter}
            onChange={handleFilterChange}
          />
        </div>

        {/* Results count */}
        <p className="mb-5 text-xs text-muted">
          {isFiltering ? 'Filtrando…' : `${filteredArticles.length} artículos encontrados`}
        </p>

        {/* Article grid */}
        {isFiltering ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ArticleCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-20 text-center">
            <p className="text-2xl mb-2">🔍</p>
            <p className="font-semibold text-text-primary">Sin resultados</p>
            <p className="text-sm text-muted mt-1">
              Intenta con otro filtro o término de búsqueda.
            </p>
          </div>
        ) : (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((article) => (
                <ArticleCard key={article.slug} article={article} size="sm" />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="rounded-2xl border border-border px-8 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
                >
                  Cargar más artículos
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
