import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseBySlug } from "@/content/cases";
import { agents } from "@/content/agents";
import { caseStudySchema, JsonLd } from "@/lib/schema";
import { CTABlock } from "@/components/Trust";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const cs = getCaseBySlug(params.slug);
  if (!cs) return { title: "Case Study Not Found" };
  return {
    title: cs.title,
    description: cs.background,
  };
}

export default function CaseDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const cs = getCaseBySlug(params.slug);
  if (!cs) notFound();

  const agentData = agents.find((a) => a.id === cs.agentId);

  return (
    <>
      <JsonLd data={caseStudySchema(cs)} />

      <section className="bg-navy py-16">
        <div className="container-content">
          <Link href="/cases" className="text-sm text-slate-400 hover:text-white">
            ← Case Studies
          </Link>
          <span className="ml-4 badge bg-navy-700 text-slate-300 capitalize">
            {cs.industry}
          </span>
          <h1 className="mt-4 font-serif text-3xl font-semibold text-white md:text-4xl">
            {cs.title}
          </h1>
          <p className="mt-2 text-sm text-slate-400">{cs.clientType}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-lg font-semibold text-navy">Background</h2>
                <p className="mt-3 prose-consulting">{cs.background}</p>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">Challenge</h2>
                <p className="mt-3 prose-consulting">{cs.challenge}</p>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">Solution</h2>
                <p className="mt-3 prose-consulting">{cs.solution}</p>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Solution Architecture
                </h2>
                <ul className="mt-4 space-y-2">
                  {cs.architecture.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-600">
                      <span className="text-steel font-medium">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Implementation Steps
                </h2>
                <ol className="mt-4 space-y-3">
                  {cs.implementationSteps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-steel-50 text-xs font-medium text-steel">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-navy">
                  Lessons Learned
                </h2>
                <ul className="mt-4 space-y-3">
                  {cs.lessonsLearned.map((lesson) => (
                    <li key={lesson} className="text-sm text-slate-600 border-l-2 border-steel-200 pl-4">
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card bg-steel-50 border-steel-200">
                <h3 className="text-sm font-semibold text-navy">Results</h3>
                <div className="mt-4 space-y-4">
                  {cs.results.map((r) => (
                    <div key={r.metric}>
                      <p className="text-xl font-semibold text-steel">
                        {r.value}
                      </p>
                      <p className="text-sm font-medium text-navy">{r.metric}</p>
                      <p className="text-xs text-slate-500">{r.context}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-sm font-semibold text-navy">Tech Stack</h3>
                <ul className="mt-3 space-y-1">
                  {cs.techStack.map((tech) => (
                    <li key={tech} className="text-sm text-slate-600">
                      • {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {agentData && (
                <div className="card">
                  <h3 className="text-sm font-semibold text-navy">
                    Related Agent
                  </h3>
                  <Link
                    href={`/agents/${agentData.slug}`}
                    className="mt-2 block text-sm text-steel hover:underline"
                  >
                    {agentData.name} →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTABlock />
    </>
  );
}
