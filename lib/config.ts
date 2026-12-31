export const siteTitle = "Escritos de Sebas Velez";
export const siteIntro =
  "Experimento de escritos de múltiples temas. Quizás sea un blog, pero no es seguro";

// URL del sitio para SEO/sitemaps (configurable por env en Vercel)
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://sebas-velez.co";

// Orden editorial de las categorías (slugs de carpeta en /content)
export const categoryOrder: string[] = [
  "liderazgo-en-tech",
  "reflexiones-personales",
];

// Nombres visibles de las categorías
export const categoryNames: Record<string, string> = {
  "liderazgo-en-tech": "Liderazgo",
  "reflexiones-personales": "Reflexiones personales",
  "articulos": "",
  ai: "AI",
  "sicologia-del-comportamiento": "Sicología del comportamiento",
  "reviews-de-libros": "Reviews de Libros",
};
