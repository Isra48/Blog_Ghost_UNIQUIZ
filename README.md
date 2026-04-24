# ⚡ UniQuiz Blog

> Blog educativo para estudiantes que se preparan para los exámenes de admisión universitaria en México — UNAM, IPN y UAM.

---

## Stack

| Tecnología | Rol |
|-----------|-----|
| **Next.js 16** (App Router) | Framework — SSG + ISR |
| **TypeScript** | Tipado estricto |
| **Tailwind CSS v4** | Design system |
| **Zustand v5** | Estado global (filtros, paginación) |
| **Ghost CMS** | CMS (conectar via `.env.local`) |
| **use-debounce** | Optimización de requests |
| **lucide-react** | Íconos |
| **better-commits** | Commits interactivos |
| **Docusaurus** | Documentación técnica |

---

## Inicio rápido

```bash
# Instala dependencias
npm install

# Copia variables de entorno
cp .env.local.example .env.local

# Levanta el servidor
npm run dev
```

Abre **http://localhost:3000**

---

## Scripts

```bash
npm run dev        # Desarrollo con hot reload
npm run build      # Build de producción
npm run start      # Servidor de producción
npm run commit     # Commit interactivo (better-commits)
npm run docs       # Documentación en http://localhost:3001
npm run docs:build # Build de la documentación
```

---

## Conectar Ghost CMS

El proyecto corre con **datos mock** por defecto (`src/data/articles.ts`).
Para conectarlo a Ghost:

1. Crea una instancia Ghost (ghost.io o self-hosted)
2. Ve a **Settings → Integrations → Add custom integration**
3. Copia el **Content API Key**
4. Llena `.env.local`:

```env
GHOST_URL=https://tu-blog.ghost.io
GHOST_CONTENT_API_KEY=tu_content_api_key
```

La app detecta automáticamente las variables — no necesitas cambiar código.

---

## Estructura del proyecto

```
src/
├── app/                  # Rutas (Next.js App Router)
│   ├── layout.tsx        # Layout raíz
│   ├── page.tsx          # Home
│   └── blog/
│       ├── page.tsx      # Listado con filtros
│       └── [slug]/       # Artículo individual
├── components/           # Componentes UI
├── data/articles.ts      # Mock data (10 artículos)
├── lib/ghost/            # Cliente Ghost + transform
├── store/blog.ts         # Zustand store
└── types/index.ts        # Tipos TypeScript
```

---

## Design tokens

| Token | Valor | Uso |
|-------|-------|-----|
| `bg` | `#0d0d0d` | Fondo principal |
| `surface` | `#1a1a1a` | Cards |
| `accent` | `#e8472a` | Rojo UniQuiz |
| `muted` | `#999999` | Texto secundario |
| `border` | `#2a2a2a` | Bordes |
| Font sans | Inter | Cuerpo de texto |
| Font display | Syne | Títulos |

---

## Commits

Este proyecto usa **better-commits** para commits descriptivos en español.

```bash
npm run commit
```

Los commits se documentan automáticamente en `.ai/CONTEXT.md` y `docs/docs/changelog.md` via el hook `.githooks/post-commit`.

---

## Documentación

```bash
npm run docs
```

Abre **http://localhost:3001** — documentación técnica completa con Docusaurus.

---

## Licencia

Privado — © 2026 UniQuiz. Hecho en México con cafeína y desvelos. ☕
