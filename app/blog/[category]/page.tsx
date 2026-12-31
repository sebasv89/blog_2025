import Link from "next/link";
import { getAllCategories, getPostsByCategory } from "@/lib/posts";
import type { Metadata } from "next";

type ParamsPromise = {
  params: Promise<{ category: string }>;
};

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ category: c.slug }));
}

export async function generateMetadata(
  { params }: ParamsPromise
): Promise<Metadata> {
  const { category } = await params;
  const cat = getAllCategories().find((c) => c.slug === category);
  return { title: cat ? cat.name : "Categoría" };
}

export default async function CategoryPage({ params }: ParamsPromise) {
  const { category } = await params;
  const cat = getAllCategories().find((c) => c.slug === category);
  const posts = getPostsByCategory(category);
  if (!cat || posts.length === 0) {
    return (
      <div>
        <p className="back">
          <Link href="/" className="back-link">← Volver al inicio</Link>
        </p>
        <h1 className="page-title">Categoría no encontrada</h1>
      </div>
    );
  }
  return (
    <div className="category-page">
      <p className="back">
        <Link href="/" className="back-link">← Volver al inicio</Link>
      </p>
      <header className="category-header">
        <p className="category-kicker">Explorar por tema</p>
        <h1 className="page-title">{cat.name}</h1>
        <p className="category-description">
          {cat.name === "Liderazgo"
            ? "Ideas y aprendizajes sobre liderazgo, estrategia y construcción de equipos."
            : cat.name === "Reflexiones personales"
              ? "Ideas, experiencias y preguntas sobre la vida fuera de los títulos y las responsabilidades."
              : ""}
        </p>
      </header>
      <ul className="grid grid-3 mt-lg">
        {posts.map((p) => (
          <li key={`${p.categorySlug}/${p.slug}`} className="post-card">
            <a className="post-title" href={`/blog/${p.categorySlug}/${p.slug}`}>{p.title}</a>
            {p.excerpt ? <p className="post-excerpt">{p.excerpt}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
