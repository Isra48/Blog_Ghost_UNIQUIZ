const QUIZ_QUESTION = {
  text: '¿Qué tipo de mezcla es el petróleo?',
  options: [
    'Mezcla gas-líquido heterogénea',
    'Mezcla heterogénea',
    'Solución heterogénea',
    'Solución homogénea',
  ],
};

export default function AppBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-xl bg-surface border border-border px-8 py-12 sm:px-12 lg:px-16 shadow-card">
        {/* Accent glow bottom-right */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0 h-100 w-100 rounded-full translate-x-1/3 translate-y-1/3"
          style={{ background: 'rgba(239, 65, 93, 0.18)', filter: 'blur(90px)' }}
        />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: text */}
          <div>
            <p className="type-label text-muted mb-6">Uniquiz · App Móvil</p>

            <h2 className="type-display text-text-primary">
              Lee aquí.{' '}
              <em className="not-italic text-accent">Practica</em>{' '}
              en tu celular.
            </h2>

            <p className="mt-5 type-body text-muted max-w-md">
              Cada artículo del blog tiene un quiz conectado en la app. Termina de leer,
              abre UniQuiz y pon a prueba lo que acabas de aprender.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#"
                className="btn-cta rounded-chip px-6 py-3 type-title text-white transition-all"
              >
                Descargar para iOS
              </a>
              <a
                href="#"
                className="rounded-chip border border-border px-6 py-3 type-title text-text-primary transition-colors hover:border-accent"
              >
                Descargar para Android
              </a>
            </div>
          </div>

          {/* Right: phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-70 rounded-xl bg-surface-2 border border-border p-5 shadow-floating">
              <p className="mb-4 type-title text-text-primary">Uniquiz</p>

              {/* Question bubble */}
              <div className="btn-cta mb-3 rounded-lg px-4 py-3 text-center type-caption text-white leading-snug">
                {QUIZ_QUESTION.text}
              </div>

              {/* Options */}
              <div className="space-y-2">
                {QUIZ_QUESTION.options.map((opt) => (
                  <div
                    key={opt}
                    className="rounded-lg border border-border bg-surface-inset px-4 py-2.5 text-center type-caption text-muted"
                  >
                    {opt}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
