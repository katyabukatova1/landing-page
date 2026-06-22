import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/content/cases";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Deep-dive case studies from production AI agent deployments. Background, architecture, implementation, and measured results.",
};

export default function CasesPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            Case Studies
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Production deployments with measured outcomes. Each case includes
            background, challenge, solution architecture, implementation
            timeline, and lessons learned.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content space-y-8">
          {caseStudies.map((cs) => (
            <Link
              key={cs.id}
              href={`/cases/${cs.slug}`}
              className="card block group"
            >
              <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-steel capitalize">{cs.industry}</span>
                    <span className="badge bg-slate-100 text-slate-600 capitalize">
                      {cs.automationLevel}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold text-navy group-hover:text-steel transition-colors">
                    {cs.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{cs.clientType}</p>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                    {cs.background}
                  </p>
                </div>
                <div className="space-y-3">
                  {cs.results.slice(0, 3).map((r) => (
                    <div key={r.metric} className="text-sm">
                      <span className="font-medium text-steel">{r.value}</span>
                      <span className="text-slate-500"> — {r.metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTABlock />
    </>
  );
}
