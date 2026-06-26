import Link from "next/link";
import { bs } from "@/lib/belitsoft-paths";
import { BelitsoftLogo } from "./Logo";

const footerLinks = {
  Solutions: [
    { label: "AI Use Cases", href: "/use-cases" },
    { label: "AI Agents Library", href: "/agents" },
    { label: "Architecture Gallery", href: "/architecture" },
    { label: "Methodology", href: "/methodology" },
  ],
  Industries: [
    { label: "Insurance", href: "/industries/insurance" },
    { label: "Healthcare", href: "/industries/healthcare" },
    { label: "Financial Services", href: "/industries/finance" },
    { label: "Distribution & Retail", href: "/industries/distribution" },
    { label: "Logistics", href: "/industries/logistics" },
    { label: "Education", href: "/industries/education" },
  ],
  Company: [
    { label: "About Belitsoft", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Classic design version", href: "/" },
  ],
};

export function BelitsoftFooter() {
  return (
    <footer className="bg-belitsoft-dark-900 text-belitsoft-gray-300">
      <div className="bs-container bs-section">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <BelitsoftLogo variant="light" showTagline />
            <p className="mt-4 text-sm leading-relaxed text-belitsoft-gray-400">
              Enterprise AI agents and automation. Custom software development
              since 2004 — offices in the USA and Europe.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wide text-white">{title}</h4>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href === "/" ? "/" : bs(link.href)}
                      className="text-sm text-belitsoft-gray-400 transition-colors hover:text-belitsoft-green"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-belitsoft-dark-700 pt-8 md:flex-row">
          <p className="text-sm text-belitsoft-gray-500">
            &copy; {new Date().getFullYear()} Belitsoft. All rights reserved.
          </p>
          <a
            href="https://belitsoft.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bs-link !text-belitsoft-green !decoration-belitsoft-green/30 hover:!text-belitsoft-green-600"
          >
            belitsoft.com →
          </a>
        </div>
      </div>
    </footer>
  );
}
