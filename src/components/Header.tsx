"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Use Cases", href: "/use-cases" },
  { label: "AI Agents", href: "/agents" },
  { label: "Case Studies", href: "/cases" },
  { label: "Methodology", href: "/methodology" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="container-content flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold text-navy">
            Meridian<span className="text-steel">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-600 transition-colors hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/belitsoft" className="text-sm text-slate-500 hover:text-navy">
            Belitsoft design
          </Link>
          <Link href="/contact" className="btn-secondary text-sm">
            Talk to a Consultant
          </Link>
          <Link href="/contact?type=demo" className="btn-primary text-sm">
            Book a Demo
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 text-sm text-slate-600"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <Link href="/contact" className="btn-secondary text-center text-sm">
              Talk to a Consultant
            </Link>
            <Link href="/contact?type=demo" className="btn-primary text-center text-sm">
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
