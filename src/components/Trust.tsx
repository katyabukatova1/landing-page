import Link from "next/link";

export function CTABlock({
  title = "Ready to scope your first AI agent?",
  subtitle = "We start with a discovery phase — mapping your workflows, assessing data readiness, and identifying feasible automation targets.",
  primaryLabel = "Request Consultation",
  primaryHref = "/contact?type=consultation",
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
