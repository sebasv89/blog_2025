export const siteTitle = "Escritos de Sebas Velez";
export const siteIntro =
  "Experimento de escritos de múltiples temas. Quizás sea un blog, pero no es seguro";

// URL del sitio para SEO/sitemaps (configurable por env en Vercel)
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://svelezblog.vercel.app";

// Orden deseado para las categorías (slugs de carpeta en /content)
export const categoryOrder: string[] = [
  "reviews-de-libros",
  "liderazgo-en-tech",
  "ai",
  "sicologia-del-comportamiento"
 
];

// Mapa opcional de nombres visibles por categoría (clave = slug de carpeta)
export const categoryNames: Record<string, string> = {
  "articulos": "Artículos",
  ai: "AI",
  "sicologia-del-comportamiento": "Sicología del comportamiento",
  "reviews-de-libros": "Reviews de Libros",
};


