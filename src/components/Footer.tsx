import Link from "next/link";

const footerLinks = {
  Solutions: [
    { label: "AI Use Cases", href: "/use-cases" },
    { label: "AI Agents Library", href: "/agents" },
    { label: "Case Studies", href: "/cases" },
    { label: "Architecture Gallery", href: "/architecture" },
  ],
  Industries: [
    { label: "Insurance", href: "/industries/insurance" },
    { label: "Healthcare", href: "/industries/healthcare" },
    { label: "Financial Services", href: "/industries/finance" },
    { label: "Logistics", href: "/industries/logistics" },
    { label: "Education", href: "/industries/education" },
    { label: "E-Commerce", href: "/industries/ecommerce" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Methodology", href: "/methodology" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-900 text-slate-300">
      <div className="container-content section-padding">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-lg font-semibold text-white">
              Meridian<span className="text-steel-100">AI</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Enterprise AI engineering. We build production AI agents
              for insurance, healthcare, finance, logistics, and education.
            </p>
            <div className="mt-4 flex gap-3">
              <span className="badge bg-navy-700 text-slate-300">ISO 27001</span>
              <span className="badge bg-navy-700 text-slate-300">GDPR Ready</span>
              <span className="badge bg-navy-700 text-slate-300">SOC 2</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-white">{title}</h4>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-700 pt-8 md:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Meridian AI Engineering. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/belitsoft" className="hover:text-white">Belitsoft design →</Link>
            <Link href="/contact" className="hover:text-white">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
