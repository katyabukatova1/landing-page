"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

const requestTypes: Record<string, { title: string; subtitle: string }> = {
  demo: {
    title: "Book a Demo",
    subtitle:
      "30-minute walkthrough of a relevant AI agent architecture for your industry.",
  },
  consultation: {
    title: "Talk to an AI Consultant",
    subtitle:
      "Discuss your use case with a senior AI architect. No sales pitch.",
  },
  assessment: {
    title: "Request AI Assessment",
    subtitle:
      "2-week discovery sprint: workflow mapping, data audit, feasibility report.",
  },
  default: {
    title: "Contact Us",
    subtitle:
      "Enterprise inquiries, partnership discussions, or general questions.",
  },
};

function ContactFormHeader() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "default";
  const config = requestTypes[type] || requestTypes.default;

  return (
    <>
      <h1 className="font-serif text-3xl font-semibold text-white md:text-4xl">
        {config.title}
      </h1>
      <p className="mt-4 max-w-2xl text-slate-300">{config.subtitle}</p>
    </>
  );
}

function ContactFormBody() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "default";

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    industry: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card py-12 text-center">
        <h2 className="text-xl font-semibold text-navy">Thank you</h2>
        <p className="mt-3 text-sm text-slate-600">
          We&apos;ll respond within one business day. For urgent inquiries,
          email{" "}
          <a href="mailto:enterprise@meridian-ai.com" className="text-steel">
            enterprise@meridian-ai.com
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-navy">Full Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Work Email *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Company *</label>
          <input
            type="text"
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Role</label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            placeholder="e.g. CTO, VP Operations"
          />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium text-navy">Industry</label>
        <select
          value={form.industry}
          onChange={(e) => setForm({ ...form, industry: e.target.value })}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Select industry</option>
          <option value="insurance">Insurance</option>
          <option value="healthcare">Healthcare</option>
          <option value="finance">Financial Services</option>
          <option value="logistics">Logistics & Supply Chain</option>
          <option value="education">Education</option>
          <option value="ecommerce">E-Commerce & Retail</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="text-sm font-medium text-navy">How can we help?</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
          placeholder="Describe your use case, current challenges, or questions."
        />
      </div>
      <input type="hidden" name="request_type" value={type} />
      <button type="submit" className="btn-primary">
        Submit Request
      </button>
      <p className="text-xs text-slate-500">
        By submitting, you agree to our privacy policy.
      </p>
    </form>
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy py-16">
        <div className="container-content">
          <Suspense fallback={<div className="h-32" />}>
            <ContactFormHeader />
          </Suspense>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-content grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Suspense
              fallback={
                <div className="h-96 animate-pulse rounded bg-slate-100" />
              }
            >
              <ContactFormBody />
            </Suspense>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h3 className="text-sm font-semibold text-navy">
                Schedule a Call
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Book a 30-minute consultation with an AI architect via Calendly.
              </p>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary mt-4 w-full text-center text-sm"
              >
                Open Calendar
              </a>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-navy">Direct Contact</h3>
              <p className="mt-2 text-sm text-slate-600">
                <a
                  href="mailto:enterprise@meridian-ai.com"
                  className="text-steel hover:underline"
                >
                  enterprise@meridian-ai.com
                </a>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                New York · London · Warsaw
              </p>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-navy">
                What happens next
              </h3>
              <ol className="mt-3 space-y-2 text-sm text-slate-600">
                <li>1. We review your inquiry within 1 business day</li>
                <li>2. Initial call with a senior AI architect (30 min)</li>
                <li>3. If there&apos;s a fit, we propose a discovery sprint</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
