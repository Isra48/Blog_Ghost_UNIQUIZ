'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Article } from '@/types';
import { formatDate } from '@/lib/utils';

interface FeaturedCarouselProps {
  articles: Article[];
}

const CARD_RATIO = 0.78; // desktop: active card = 78% → ~11% peek each side
const GAP = 20;
const AUTOPLAY_MS = 4500;

export default function FeaturedCarousel({ articles }: FeaturedCarouselProps) {
  const [index, setIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const total = articles.length;

  // Measure container — full-width on mobile (<640), peek on desktop
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, total]);

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  if (total === 0) return null;

  const isMobile = containerWidth > 0 && containerWidth < 640;
  const ratio = isMobile ? 1 : CARD_RATIO;
  const cardWidth = containerWidth * ratio;
  const peekOffset = (containerWidth - cardWidth) / 2;
  const translateX = peekOffset - index * (cardWidth + GAP);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ── Clipping wrapper ── */}
      <div ref={containerRef} className="overflow-hidden">
        {/* ── Track ── */}
        <div
          className="flex"
          style={{
            gap: `${GAP}px`,
            transform: `translateX(${translateX}px)`,
            transition: containerWidth ? 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
          }}
        >
          {articles.map((article, i) => {
            const isActive = i === index;
            return (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                aria-label={article.title}
                className="relative flex-none h-72 sm:h-105 lg:h-115 overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                style={{
                  width: cardWidth ? `${cardWidth}px` : isMobile ? '100%' : '78%',
                  opacity: isActive ? 1 : 0.55,
                  transform: isActive ? 'scale(1)' : 'scale(0.97)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                {article.coverImage ? (
                  <img
                    src={article.coverImage}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 bg-surface-2" />
                )}

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="mb-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {article.university}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {article.category}
                    </span>
                  </div>
                  <h2 className="type-headline text-white line-clamp-2 max-w-2xl">
                    {article.title}
                  </h2>
                  <p className="mt-2 type-caption text-white/65">
                    by {article.author.name}&nbsp;·&nbsp;{formatDate(article.publishedAt)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Left arrow — icon only ── */}
      <button
        onClick={prev}
        aria-label="Artículo anterior"
        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-white transition-opacity hover:opacity-60"
        style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.9))' }}
      >
        <ChevronLeft size={28} strokeWidth={2.5} />
      </button>

      {/* ── Right arrow — icon only ── */}
      <button
        onClick={next}
        aria-label="Siguiente artículo"
        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 text-white transition-opacity hover:opacity-60"
        style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.9))' }}
      >
        <ChevronRight size={28} strokeWidth={2.5} />
      </button>

      {/* ── Dots ── */}
      <div className="mt-4 flex items-center justify-center gap-1.5">
        {articles.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Ir al artículo ${i + 1}`}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === index ? 24 : 6,
              height: 6,
              background: i === index ? '#ef415d' : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
