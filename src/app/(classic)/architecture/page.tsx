import type { Metadata } from "next";
import Link from "next/link";
import { architectures } from "@/content/architectures";
import { CTABlock } from "@/components/Trust";

export const metadata: Metadata = {
  title: "AI Agent Architecture Gallery",
  description:
    "Reusable AI agent architecture patterns: RAG Q&A, document processing, multi-agent orchestration, real-time scoring, and conversational support.",
};

export default function ArchitecturePage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
            Architecture Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            Proven architectural approaches for enterprise AI agent deployment.
            Patterns emphasize security, scalability, and adaptability to your
            data sources, systems, and compliance requirements.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content space-y-10">
          {architectures.map((arch) => (
            <div key={arch.id} className="card">
              <h2 className="text-xl font-semibold text-navy">{arch.name}</h2>
              <p className="mt-2 text-sm text-slate-600">{arch.description}</p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-navy">Components</h3>
                  <ul className="mt-2 space-y-1">
                    {arch.components.map((c) => (
                      <li key={c} className="text-sm text-slate-600">
                        • {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-navy">Use Cases</h3>
                  <ul className="mt-2 space-y-1">
                    {arch.useCases.map((u) => (
                      <li key={u} className="text-sm text-slate-600">
                        • {u}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-navy">Flow Diagram</h3>
                <pre className="mt-2 overflow-x-auto rounded border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                  {arch.diagram}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABlock
        title="Need a custom architecture for your workflow?"
        subtitle="We map your process, select the right pattern, and deliver a technical design in 2–3 weeks."
      />
    </>
  );
}
