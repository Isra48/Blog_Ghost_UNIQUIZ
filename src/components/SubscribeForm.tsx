'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function SubscribeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  function validate(value: string): string {
    if (!value) return 'Ingresa tu correo electrónico.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return 'El formato no es válido.';
    return '';
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg = validate(email);
    if (msg) {
      setError(msg);
      return;
    }
    setError('');
    setStatus('loading');

    // Replace with Ghost Members API or your email service
    await new Promise((r) => setTimeout(r, 800));
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-surface border border-border px-6 py-4">
        <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
        <div>
          <p className="font-semibold text-text-primary text-sm">¡Listo! Estás suscrito.</p>
          <p className="text-xs text-muted mt-0.5">Te avisamos con cada artículo nuevo.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="tu@correo.com"
            aria-label="Correo electrónico"
            className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-muted outline-none transition-colors focus:border-accent"
          />
          {error && (
            <p className="mt-1.5 text-xs text-accent">{error}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          {status === 'loading' ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          ) : (
            <>
              Suscribirme
              <ArrowRight size={14} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
