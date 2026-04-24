import Link from 'next/link';
import { ArrowRight, BookOpen, Star, Zap } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import AppBanner from '@/components/AppBanner';
import HeroImage from '@/components/HeroImage';
import { getFeaturedArticles } from '@/data/articles';

export const revalidate = 1800;

const STATS = [
  { value: '92%', label: 'de nuestros lectores aprueba el examen', icon: Star },
  { value: '4.8★', label: 'calificación promedio en la app', icon: Zap },
  { value: '+30k', label: 'reactivos disponibles para practicar', icon: BookOpen },
];

export default function HomePage() {
  const featured = getFeaturedArticles().slice(0, 3);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden min-h-dvh flex items-center">
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 items-center gap-8 py-16">
            {/* Left: illustration */}
            <div className="flex items-center justify-center order-2 lg:order-1">
              <HeroImage />
            </div>

            {/* Right: text */}
            <div className="flex flex-col items-start lg:items-end text-left lg:text-right order-1 lg:order-2">
              <h1 className="font-display text-7xl sm:text-8xl font-black text-text-primary leading-none">
                Uniquiz
              </h1>
              <p className="mt-6 max-w-md text-base sm:text-lg text-muted leading-relaxed">
                Una app creada por estudiantes para estudiantes que también realizaron
                el mismo examen de ingreso a la universidad.
              </p>
              <Link
                href="/quiz"
                className="mt-10 rounded-chip bg-accent px-8 py-4 text-base font-semibold text-white underline underline-offset-2 transition-colors hover:bg-accent-hover"
              >
                Quízate!
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured ── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
              Artículos destacados
            </h2>
            <p className="mt-1 text-sm text-muted">Lo más leído esta semana</p>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-1.5 text-sm text-accent hover:text-accent-hover transition-colors"
          >
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((article) => (
            <ArticleCard key={article.slug} article={article} size="lg" />
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={value} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-text-primary">{value}</p>
                  <p className="text-sm text-muted">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppBanner />
    </>
  );
}
