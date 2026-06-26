import { architectures } from "@/content/architectures";
import { BsCTA, BsPageHero } from "@/components/belitsoft/Cards";

export default function BelitsoftArchitecturePage() {
  return (
    <>
      <BsPageHero
        title="Architecture Gallery"
        description="Proven architectural approaches for enterprise AI agent deployment. Patterns emphasize security, scalability, and adaptability to your data sources, systems, and compliance requirements."
      />

      <section className="bs-section bg-white">
        <div className="bs-container space-y-8">
          {architectures.map((arch) => (
            <div key={arch.id} className="bs-card">
              <h2 className="text-xl font-bold text-belitsoft-dark">{arch.name}</h2>
              <p className="mt-2 text-sm text-belitsoft-gray-600">{arch.description}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-bold text-belitsoft-dark">Components</h3>
                  <ul className="mt-2 space-y-1">
                    {arch.components.map((c) => (
                      <li key={c} className="text-sm text-belitsoft-gray-600">• {c}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-belitsoft-dark">Use cases</h3>
                  <ul className="mt-2 space-y-1">
                    {arch.useCases.map((u) => (
                      <li key={u} className="text-sm text-belitsoft-gray-600">• {u}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <pre className="mt-6 overflow-x-auto rounded-lg bg-belitsoft-gray-50 p-4 text-xs leading-relaxed text-belitsoft-gray-600">
                {arch.diagram}
              </pre>
            </div>
          ))}
        </div>
      </section>

      <BsCTA title="Need a custom architecture for your workflow?" />
    </>
  );
}
