import { Article, Author, University, Category } from '@/types';

const AUTHORS: Author[] = [
  {
    id: 'author-1',
    name: 'María González',
    bio: 'Profesora de matemáticas con 10 años de experiencia en preparación para exámenes de admisión universitaria. Egresada de la UNAM con maestría en educación matemática.',
    role: 'Docente Senior',
    social: { twitter: '@mariagonzalez_unam' },
  },
  {
    id: 'author-2',
    name: 'Carlos Ramírez',
    bio: 'Especialista en metodología y comprensión lectora. Ha guiado a más de 500 estudiantes al IPN. Comunicólogo por la UAM.',
    role: 'Tutor Especialista',
    social: { linkedin: 'carlos-ramirez-edu' },
  },
  {
    id: 'author-3',
    name: 'Ana Torres',
    bio: 'Física egresada de la UAM Iztapalapa. Apasionada por hacer las ciencias exactas accesibles. Mentora en OLIMPIMAT.',
    role: 'Investigadora y Tutora',
    social: { twitter: '@ana_torres_ciencia' },
  },
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    slug: 'guia-completa-examen-unam-2025',
    title: 'Guía completa para el examen de admisión UNAM 2025',
    excerpt:
      'Todo lo que necesitas saber sobre el EXANI-II: estructura, temas clave, estrategias de tiempo y consejos de estudiantes que ya ingresaron.',
    content: `## ¿Qué evalúa el examen?

El EXANI-II evalúa cuatro áreas principales: pensamiento matemático, pensamiento analítico, estructura de la lengua y comprensión lectora. Con más de 120,000 aspirantes por ciclo, la preparación temprana es la diferencia.

## Estrategia con 6 meses de anticipación

Comenzar 6 meses antes te da tiempo para revisar todos los temas sin presión, identificar áreas débiles y hacer simulacros periódicos. La clave está en la consistencia diaria sobre el maratón de último momento.

## Práctica con reactivos reales

Resuelve al menos 50 reactivos diarios de exámenes anteriores organizados por tema y dificultad. Registra tus errores y revisa el por qué de cada respuesta incorrecta.`,
    author: AUTHORS[0],
    university: 'UNAM',
    category: 'General',
    tags: ['UNAM', 'Guía', 'Admisión', '2025', 'EXANI-II'],
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&auto=format&q=80',
    publishedAt: '2025-12-15T10:00:00Z',
    readingTime: 8,
    isPremium: false,
    isFeatured: true,
    relatedSlugs: ['matematicas-unam-algebra', 'comprension-lectora-estrategias'],
  },
  {
    id: '2',
    slug: 'matematicas-unam-algebra',
    title: 'Álgebra para el EXANI-II: los 20 temas más frecuentes',
    excerpt:
      'Análisis estadístico de 10 años de exámenes UNAM para identificar los temas de álgebra con mayor probabilidad de aparecer.',
    content: `## Los temas que más aparecen

Basándonos en 10 años de exámenes, factorización aparece en el 89% de los casos, seguida de ecuaciones cuadráticas (85%) y sistemas de ecuaciones (82%).

## Factorización: la base de todo

Dominar factorización te permite resolver problemas de otras áreas. Practica con los 6 casos principales y automatiza el reconocimiento de patrones antes de memorizar procedimientos.

## Tip de tiempo

En el examen, si un problema de álgebra te toma más de 3 minutos, márcalo y continúa. Regresa al final con la mente fresca.`,
    author: AUTHORS[0],
    university: 'UNAM',
    category: 'Matemáticas',
    tags: ['Álgebra', 'UNAM', 'Matemáticas', 'Frecuencia', 'EXANI'],
    coverImage: 'https://images.unsplash.com/photo-1509869175650-a1d97972541a?w=1200&auto=format&q=80',
    publishedAt: '2025-12-20T10:00:00Z',
    readingTime: 6,
    isPremium: false,
    isFeatured: true,
    relatedSlugs: ['guia-completa-examen-unam-2025', 'geometria-para-el-examen-ipn'],
  },
  {
    id: '3',
    slug: 'comprension-lectora-estrategias',
    title: 'Comprensión lectora: el área que más sube tu puntaje',
    excerpt:
      'Con la técnica correcta, comprensión lectora puede ser tu área más alta. Aquí el método que usan los estudiantes con 90+ de aciertos.',
    content: `## Por qué es la oportunidad de oro

A diferencia de matemáticas o ciencias, comprensión lectora no requiere memorizar fórmulas. Se trata de leer con un propósito y saber qué busca cada tipo de pregunta.

## El método PRLQ

Preview, Read, List, Question. Primero lee el título y primer párrafo para activar contexto (30 seg), luego lee el texto completo sin detenerte, después lista las ideas principales y finalmente responde las preguntas.

## Tipos de preguntas y cómo atacarlas

Las preguntas de idea principal son las más fáciles: la respuesta casi siempre está en el primer o último párrafo. Las de inferencia requieren ir más allá del texto explícito.`,
    author: AUTHORS[1],
    university: 'General',
    category: 'Metodología',
    tags: ['Comprensión lectora', 'Metodología', 'Estrategia', 'Español'],
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&auto=format&q=80',
    publishedAt: '2026-01-05T10:00:00Z',
    readingTime: 5,
    isPremium: false,
    isFeatured: true,
    relatedSlugs: ['guia-completa-examen-unam-2025', 'tecnica-pomodoro-estudio'],
  },
  {
    id: '4',
    slug: 'geometria-para-el-examen-ipn',
    title: 'Geometría analítica para el examen del IPN: guía visual',
    excerpt:
      'Las cónicas, distancias y ecuaciones de recta son el núcleo de geometría en el CENEVAL. Aprende a visualizarlas antes de operar.',
    content: `## Por qué el IPN evalúa diferente

El examen del IPN tiene mayor énfasis en ciencias exactas que la UNAM. Geometría analítica representa aproximadamente el 15% del total de reactivos matemáticos.

## Las cónicas que más aparecen

Circunferencia y parábola son obligatorias. Elipse e hipérbola aparecen con menos frecuencia pero cuando salen, los estudiantes sin preparación los saltan.

## Método visual primero

Antes de plantear ecuaciones, dibuja el problema. Un sketch de 20 segundos previene errores de signo y te da claridad sobre qué se está pidiendo.`,
    author: AUTHORS[2],
    university: 'IPN',
    category: 'Matemáticas',
    tags: ['Geometría', 'IPN', 'CENEVAL', 'Matemáticas', 'Cónicas'],
    coverImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&auto=format&q=80',
    publishedAt: '2026-01-10T10:00:00Z',
    readingTime: 7,
    isPremium: true,
    isFeatured: false,
    relatedSlugs: ['matematicas-unam-algebra', 'fisica-basica-ipn'],
  },
  {
    id: '5',
    slug: 'tecnica-pomodoro-estudio',
    title: 'Técnica Pomodoro adaptada para preparación de exámenes',
    excerpt:
      'El Pomodoro clásico funciona para trabajo creativo, pero los exámenes requieren bloques de práctica más largos. Esta es la versión adaptada.',
    content: `## El problema del Pomodoro estándar

Los bloques de 25 minutos interrumpen el flujo cuando resuelves problemas complejos. Un simulacro de examen dura 2-3 horas continuas, así que tu cerebro necesita entrenarse para esa duración.

## Pomodoro adaptado para exámenes

Usa bloques de 45 minutos de práctica intensiva + 10 minutos de revisión activa (no descanso pasivo). La revisión activa significa identificar patrones en tus errores, no solo ver las respuestas correctas.

## El ritual de inicio

Los 5 minutos antes de cada bloque son cruciales. Revisa brevemente lo que vas a practicar, apaga notificaciones y di en voz alta qué vas a lograr en el bloque. Esto activa el modo de enfoque.`,
    author: AUTHORS[1],
    university: 'General',
    category: 'Metodología',
    tags: ['Pomodoro', 'Estudio', 'Productividad', 'Metodología'],
    coverImage: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&auto=format&q=80',
    publishedAt: '2026-01-15T10:00:00Z',
    readingTime: 4,
    isPremium: false,
    isFeatured: false,
    relatedSlugs: ['comprension-lectora-estrategias', 'semana-antes-del-examen'],
  },
  {
    id: '6',
    slug: 'fisica-basica-ipn',
    title: 'Física básica para el IPN: los conceptos que no puedes ignorar',
    excerpt:
      'Cinemática, dinámica y termodinámica son el núcleo del área de ciencias en el examen del IPN. Esta guía cubre los fundamentos con ejemplos.',
    content: `## La trampa de memorizar fórmulas

El error más común es memorizar fórmulas sin entender qué representa cada variable. En el examen, cambian los contextos y los estudiantes que memorizaron sin entender se bloquean.

## Cinemática: movimiento con intención

Empieza por entender que todas las ecuaciones cinemáticas describen una misma situación desde diferentes ángulos. Si entiendes MRU y MRUA profundamente, el resto fluye.

## Dinámica: las tres leyes como herramienta

Las leyes de Newton no son reglas a memorizar, son herramientas de análisis. Practica identificando las fuerzas en cada problema antes de plantearlo matemáticamente.`,
    author: AUTHORS[2],
    university: 'IPN',
    category: 'Ciencias',
    tags: ['Física', 'IPN', 'Cinemática', 'Dinámica', 'Ciencias'],
    coverImage: 'https://images.unsplash.com/photo-1532094349884-543290d55c72?w=1200&auto=format&q=80',
    publishedAt: '2026-01-20T10:00:00Z',
    readingTime: 9,
    isPremium: true,
    isFeatured: false,
    relatedSlugs: ['geometria-para-el-examen-ipn', 'guia-completa-examen-unam-2025'],
  },
  {
    id: '7',
    slug: 'examen-uam-todo-lo-que-debes-saber',
    title: 'Examen UAM 2025: estructura, puntaje y cómo prepararte en 3 meses',
    excerpt:
      'La UAM tiene tres campus con diferentes carreras y un sistema de admisión propio. Aquí el desglose completo para no llevarte sorpresas.',
    content: `## Tres campus, un examen

A diferencia de la UNAM, la UAM (Azcapotzalco, Iztapalapa, Xochimilco) usa el mismo examen para todas sus unidades. El puntaje mínimo varía por carrera y unidad.

## Estructura del examen

El examen evalúa habilidades matemáticas (40%), comprensión lectora (35%) y conocimiento general (25%). No hay física ni química como materia separada, pero sí razonamiento científico.

## Plan de 3 meses

Mes 1: diagnóstico y fundamentos. Mes 2: práctica intensiva con simulacros semanales. Mes 3: simulacros completos y revisión de errores frecuentes.`,
    author: AUTHORS[0],
    university: 'UAM',
    category: 'General',
    tags: ['UAM', 'Admisión', '2025', 'Estructura', 'Guía'],
    coverImage: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&auto=format&q=80',
    publishedAt: '2026-01-25T10:00:00Z',
    readingTime: 6,
    isPremium: false,
    isFeatured: false,
    relatedSlugs: ['comprension-lectora-estrategias', 'tecnica-pomodoro-estudio'],
  },
  {
    id: '8',
    slug: 'errores-frecuentes-examen-admision',
    title: '10 errores que te harán perder puntos en cualquier examen de admisión',
    excerpt:
      'Después de analizar miles de simulacros, estos son los errores sistemáticos que los estudiantes cometen y cómo evitarlos.',
    content: `## Error #1: Leer las opciones antes de resolver

El 67% de los estudiantes lee las opciones de respuesta antes de resolver el problema. Esto contamina tu pensamiento con distractores diseñados para atrapar errores comunes.

## Error #2: Saltarse el proceso de descarte

Las opciones incorrectas siempre tienen una lógica de distractor. Entender por qué las otras opciones están mal refuerza tu comprensión y te da puntos extra en preguntas donde no estás seguro.

## Error #3: No administrar el tiempo

Llevar un ritmo de no más de 1.5 minutos por reactivo es fundamental. Practica con cronómetro desde el inicio de tu preparación, no solo en los simulacros finales.`,
    author: AUTHORS[1],
    university: 'General',
    category: 'Metodología',
    tags: ['Errores', 'Metodología', 'Examen', 'Tips', 'General'],
    coverImage: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=1200&auto=format&q=80',
    publishedAt: '2026-02-01T10:00:00Z',
    readingTime: 5,
    isPremium: false,
    isFeatured: false,
    relatedSlugs: ['tecnica-pomodoro-estudio', 'semana-antes-del-examen'],
  },
  {
    id: '9',
    slug: 'semana-antes-del-examen',
    title: 'La semana antes del examen: qué hacer y qué evitar',
    excerpt:
      'Los últimos 7 días antes del examen son los más críticos y también los más mal aprovechados. Esta es la guía definitiva de esa semana.',
    content: `## Lo que NO debes hacer

No estudies material nuevo. La semana antes no es para aprender temas nuevos, es para consolidar lo que ya sabes. Introducir conceptos nuevos genera ansiedad y confusión.

## Días -7 a -4: repaso ligero

Revisa tus resúmenes y apuntes de los temas más frecuentes. Haz un simulacro completo el día -5 para identificar últimas áreas de oportunidad.

## Días -3 a -1: modo conservación

Reduce la práctica al 50%. Duerme 8 horas. Come bien. El rendimiento cognitivo cae dramáticamente con menos de 7 horas de sueño.

## El día anterior

Nada de estudio intensivo. Revisa brevemente el lugar del examen, prepara todo lo necesario y duerme temprano. Tu cerebro necesita recuperación, no más datos.`,
    author: AUTHORS[1],
    university: 'General',
    category: 'Metodología',
    tags: ['Preparación', 'Semana del examen', 'Metodología', 'Descanso'],
    coverImage: 'https://images.unsplash.com/photo-1520206319049-99a8e0e6a41a?w=1200&auto=format&q=80',
    publishedAt: '2026-02-10T10:00:00Z',
    readingTime: 5,
    isPremium: false,
    isFeatured: false,
    relatedSlugs: ['errores-frecuentes-examen-admision', 'tecnica-pomodoro-estudio'],
  },
  {
    id: '10',
    slug: 'historia-mexico-unam-temas-clave',
    title: 'Historia de México para la UNAM: los 15 temas que siempre aparecen',
    excerpt:
      'Historia es el área donde más puntos se pueden ganar con menos esfuerzo. Aquí los temas de alta frecuencia y cómo memorizarlos con contexto.',
    content: `## Por qué historia es una oportunidad

A diferencia de matemáticas, donde un error de proceso invalida todo, en historia cada reactivo es independiente. Un estudiante bien preparado puede llegar a 90%+ en esta área.

## Los 15 temas de alta frecuencia

Independencia, Reforma, Porfiriato, Revolución Mexicana y el México contemporáneo son los pilares. Dentro de la Revolución, los caudillos y sus proyectos políticos aparecen constantemente.

## Memorizando con contexto, no con fechas

El error clásico es memorizar fechas aisladas. En cambio, construye una narrativa: entiende las causas, los actores y las consecuencias de cada evento. Las fechas llegan solas cuando tienes el contexto.`,
    author: AUTHORS[0],
    university: 'UNAM',
    category: 'Historia',
    tags: ['Historia', 'UNAM', 'México', 'Temas clave', 'Alta frecuencia'],
    coverImage: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&auto=format&q=80',
    publishedAt: '2026-02-15T10:00:00Z',
    readingTime: 7,
    isPremium: true,
    isFeatured: false,
    relatedSlugs: ['guia-completa-examen-unam-2025', 'comprension-lectora-estrategias'],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getFeaturedArticles(): Article[] {
  return ARTICLES.filter((a) => a.isFeatured);
}

export function getRecentArticles(count = 5): Article[] {
  return [...ARTICLES]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
}

export function getArticlesByUniversity(university: University): Article[] {
  return ARTICLES.filter((a) => a.university === university || university === 'General');
}

export function getArticlesByCategory(category: string): Article[] {
  if (category === 'Todo') return ARTICLES;
  return ARTICLES.filter((a) => a.category === category || a.university === category);
}

export function getRelatedArticles(slugs: string[]): Article[] {
  return slugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => a !== undefined);
}

export const UNIVERSITIES: string[] = ['Todo', 'UNAM', 'IPN', 'UAM'];
export const CATEGORIES: string[] = ['Todo', 'Matemáticas', 'Metodología', 'Historia', 'Ciencias'];
export const FILTER_OPTIONS: string[] = ['Todo', 'UNAM', 'IPN', 'UAM', 'Matemáticas', 'Metodología'];
