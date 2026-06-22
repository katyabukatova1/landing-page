import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/content/articles";
import { articleSchema, JsonLd } from "@/lib/schema";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={articleSchema(article)} />

      <section className="bg-navy py-16">
        <div className="container-content max-w-prose">
          <Link
            href="/insights"
            className="text-sm text-slate-400 hover:text-white"
          >
            ← Insights
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-white">
            {article.title}
          </h1>
          <p className="mt-4 text-slate-300">{article.excerpt}</p>
          <div className="mt-4 flex gap-4 text-sm text-slate-400">
            <span>{article.author}</span>
            <span>{article.readTime} read</span>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content max-w-prose">
          {article.content.map((paragraph, i) => (
            <p key={i} className="prose-consulting mb-6">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
