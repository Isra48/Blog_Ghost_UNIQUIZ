'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { User } from 'lucide-react';
import { clsx } from 'clsx';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/testimonios', label: 'Testimonios' },
  { href: '/contacto', label: 'Contacto' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 h-nav border-b border-border glass">
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-sans font-semibold text-text-primary hover:text-accent transition-colors"
        >
          Uniquiz
        </Link>

        {/* Links — hidden on mobile */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={clsx(
                    'px-3 py-2 text-sm font-sans font-normal transition-colors',
                    isActive
                      ? 'text-accent'
                      : 'text-muted hover:text-text-primary'
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/quiz"
            className="hidden sm:flex items-center rounded-chip border border-accent px-4 py-1.5 text-sm font-semibold text-accent transition-all hover:bg-accent hover:text-white"
          >
            Quiz
          </Link>
          <button
            aria-label="Perfil de usuario"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <User size={16} />
          </button>
        </div>
      </nav>
    </header>
  );
}
