"use client";

import Link from "next/link";
import { useState } from "react";
import { bs } from "@/lib/belitsoft-paths";
import { BelitsoftLogo } from "./Logo";

const navItems = [
  { label: "Use Cases", href: "/use-cases" },
  { label: "AI Agents", href: "/agents" },
  { label: "Methodology", href: "/methodology" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function BelitsoftHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="border-b border-belitsoft-gray-200 bg-belitsoft-slate-50">
        <div className="bs-container flex h-9 items-center justify-between text-xs text-belitsoft-slate">
          <span className="hidden sm:inline">Enterprise AI Agents Portal</span>
          <div className="flex items-center gap-4">
            <a
              href="https://belitsoft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-belitsoft-green"
            >
              belitsoft.com
            </a>
            <Link href="/" className="hover:text-belitsoft-green">
              Classic design
            </Link>
          </div>
        </div>
      </div>
      <div className="bs-container flex h-[72px] items-center justify-between">
        <BelitsoftLogo showTagline />

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={bs(item.href)}
              className="text-sm font-medium text-belitsoft-gray-700 transition-colors hover:text-belitsoft-green"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href={bs("/contact?type=consultation")} className="bs-btn-link-green !normal-case">
            Contact our team →
          </Link>
          <Link href={bs("/contact?type=demo")} className="bs-btn-primary !px-5 !py-2.5 !text-xs">
            Book a Demo →
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6 text-belitsoft-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-belitsoft-gray-200 bg-white px-4 py-4 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={bs(item.href)}
              className="block py-2 text-sm font-medium text-belitsoft-gray-700"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <Link href={bs("/contact?type=consultation")} className="bs-btn-secondary text-center text-sm">
              Contact our team →
            </Link>
            <Link href={bs("/contact?type=demo")} className="bs-btn-primary text-center text-sm">
              Book a Demo →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
