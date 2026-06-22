import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/content/articles";

export const metadata: Metadata = {
  title: "Insights & Knowledge Hub",
  description:
    "AI engineering articles, whitepapers, architecture breakdowns, and benchmarks from the Meridian AI Engineering team.",
};

const categoryLabels: Record<string, string> = {
  article: "Article",
  whitepaper: "Whitepaper",
  benchmark: "Benchmark",
  architecture: "Architecture",
};

export default function InsightsPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            Insights
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Technical writing from our engineering team. Architecture breakdowns,
            deployment lessons, and benchmarks — not thought leadership fluff.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content space-y-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="card block group"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="badge-steel">
                  {categoryLabels[article.category]}
                </span>
                <span className="text-xs text-slate-500">
                  {article.readTime} read
                </span>
                <span className="text-xs text-slate-500">
                  {new Date(article.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-navy group-hover:text-steel transition-colors">
                {article.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{article.excerpt}</p>
              <p className="mt-3 text-xs text-slate-500">{article.author}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
