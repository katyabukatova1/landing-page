import Link from "next/link";

const clients = [
  "Regional Insurer",
  "Health System",
  "Payment Processor",
  "National Distributor",
  "Public University",
  "Fashion Retailer",
  "Global Bank",
  "Logistics Provider",
];

export function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-8">
      <div className="container-content">
        <p className="text-center text-xs font-medium uppercase tracking-wider text-slate-500">
          Trusted by enterprise teams across six industries
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {clients.map((client) => (
            <span
              key={client}
              className="text-sm font-medium text-slate-400"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MetricsBar() {
  const metrics = [
    { value: "40+", label: "Production AI agents deployed" },
    { value: "6", label: "Industries served" },
    { value: "85%", label: "Client retention rate" },
    { value: "< 8 mo", label: "Average ROI payback" },
  ];

  return (
    <section className="bg-navy py-12">
      <div className="container-content">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="metric-value text-white">{m.value}</div>
              <p className="mt-1 text-sm text-slate-300">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTABlock({
  title = "Ready to scope your first AI agent?",
  subtitle = "We start with a 2-week discovery sprint — mapping your workflows, identifying the highest-ROI automation targets, and delivering a technical feasibility assessment.",
  primaryLabel = "Request AI Assessment",
  primaryHref = "/contact?type=assessment",
  secondaryLabel = "Book a Demo",
  secondaryHref = "/contact?type=demo",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-slate-50 py-16">
      <div className="container-content text-center">
        <h2 className="section-title">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">{subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href={primaryHref} className="btn-primary">
            {primaryLabel}
          </Link>
          <Link href={secondaryHref} className="btn-secondary">
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const quotes = [
    {
      text: "They mapped our claims process in week one and had a working pilot by week six. No slide decks — just engineering.",
      role: "VP Operations",
      industry: "Regional P&C Insurer",
    },
    {
      text: "Our physicians were skeptical until they saw the ambient documentation agent in their own workflow. Adoption hit 78% in 90 days.",
      role: "CMIO",
      industry: "Multi-State Health System",
    },
    {
      text: "The fraud detection agent cut our false positive rate from 94% to 38%. That alone justified the investment.",
      role: "Head of Risk",
      industry: "Payment Processor",
    },
  ];

  return (
    <section className="section-padding">
      <div className="container-content">
        <h2 className="section-title">What clients say</h2>
        <p className="section-subtitle">
          Short feedback from enterprise teams we work with. Names anonymized per engagement terms.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <blockquote key={i} className="card">
              <p className="text-sm leading-relaxed text-slate-600">
                &ldquo;{q.text}&rdquo;
              </p>
              <footer className="mt-4 border-t border-slate-100 pt-4">
                <p className="text-sm font-medium text-navy">{q.role}</p>
                <p className="text-xs text-slate-500">{q.industry}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
