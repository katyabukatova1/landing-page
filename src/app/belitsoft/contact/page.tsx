"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BsCTA } from "@/components/belitsoft/Cards";

const requestTypes: Record<string, { title: string; subtitle: string }> = {
  demo: { title: "Book a Demo", subtitle: "30-minute walkthrough of a relevant AI agent architecture for your industry." },
  consultation: { title: "Talk to a Consultant", subtitle: "Discuss your use case with a senior engineer. No sales pitch." },
  assessment: { title: "Request Consultation", subtitle: "Structured discovery: workflow mapping, data review, and feasibility report." },
  default: { title: "Contact Us", subtitle: "Enterprise inquiries, partnership discussions, or general questions." },
};

function BelitsoftContactForm() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "default";
  const config = requestTypes[type] || requestTypes.default;

  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "", industry: "", message: "" });

  const inputClass =
    "mt-1 w-full rounded-lg border border-belitsoft-gray-300 px-4 py-2.5 text-sm focus:border-belitsoft-green focus:outline-none focus:ring-1 focus:ring-belitsoft-green";

  if (submitted) {
    return (
      <div className="bs-card text-center">
        <h2 className="text-xl font-bold text-belitsoft-dark">Thank you</h2>
        <p className="mt-2 text-sm text-belitsoft-gray-600">We will get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <>
      <section className="border-b-4 border-belitsoft-green bg-belitsoft-gray-50">
        <div className="bs-container py-12 md:py-16">
          <h1 className="bs-title">{config.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-belitsoft-gray-600">{config.subtitle}</p>
        </div>
      </section>

      <section className="bs-section bg-white">
        <div className="bs-container max-w-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            {[
              { id: "name", label: "Full name", type: "text", required: true },
              { id: "email", label: "Work email", type: "email", required: true },
              { id: "company", label: "Company", type: "text", required: true },
              { id: "role", label: "Role", type: "text", required: false },
            ].map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="text-sm font-semibold text-belitsoft-dark">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  required={field.required}
                  className={inputClass}
                  value={form[field.id as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                />
              </div>
            ))}
            <div>
              <label htmlFor="industry" className="text-sm font-semibold text-belitsoft-dark">Industry</label>
              <select id="industry" className={inputClass} value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })}>
                <option value="">Select industry</option>
                {["Insurance","Healthcare","Finance","Distribution","Retail","Logistics","Education","E-Commerce","Other"].map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-semibold text-belitsoft-dark">Message</label>
              <textarea id="message" rows={4} className={inputClass} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <button type="submit" className="bs-btn-primary w-full">Submit →</button>
          </form>
        </div>
      </section>
    </>
  );
}

export default function BelitsoftContactPage() {
  return (
    <>
      <Suspense fallback={<div className="bs-container py-20">Loading...</div>}>
        <BelitsoftContactForm />
      </Suspense>
      <BsCTA title="Prefer to talk first?" subtitle="Schedule a consultation to discuss your workflow and data environment." />
    </>
  );
}
