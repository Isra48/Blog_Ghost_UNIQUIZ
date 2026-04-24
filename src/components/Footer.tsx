import Link from 'next/link';
import SubscribeForm from '@/components/SubscribeForm';

const FOOTER_LINKS = {
  Producto: [
    { href: '/quiz', label: 'App Quiz' },
    { href: '/pricing', label: 'Planes' },
    { href: '/testimonios', label: 'Testimonios' },
  ],
  Blog: [
    { href: '/blog?filter=UNAM', label: 'Para UNAM' },
    { href: '/blog?filter=IPN', label: 'Para IPN' },
    { href: '/blog?filter=UAM', label: 'Para UAM' },
    { href: '/blog?filter=Metodología', label: 'Metodología' },
  ],
  Empresa: [
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/contacto', label: 'Contacto' },
    { href: '/privacidad', label: 'Privacidad' },
    { href: '/terminos', label: 'Términos' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">

        {/* ── Subscribe strip ── */}
        <div className="mb-10 pb-10 border-b border-border grid gap-4 sm:grid-cols-2 sm:items-center">
          <div>
            <p className="type-title text-text-primary">Recibe los artículos nuevos</p>
            <p className="mt-1 type-caption text-muted">Sin spam. Solo lo mejor, cuando sale.</p>
          </div>
          <SubscribeForm />
        </div>

        {/* ── Links grid ── */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="type-title text-text-primary hover:text-accent transition-colors"
            >
              Uniquiz
            </Link>
            <p className="mt-3 type-caption text-muted leading-relaxed">
              Preparación inteligente para los exámenes de admisión más competidos de México.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="type-label text-muted mb-4">{section}</h3>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="type-caption text-muted hover:text-text-primary transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-12 border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="type-caption text-muted">
            © 2026 UniQuiz. Hecho en México con cafeína y desvelos.
          </p>
          <span className="flex items-center gap-1.5 type-caption text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Todos los sistemas operativos
          </span>
        </div>
      </div>
    </footer>
  );
}
