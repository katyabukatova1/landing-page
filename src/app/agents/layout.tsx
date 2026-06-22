import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Agents Library",
  description:
    "Catalog of production-ready AI agent architectures. Filter by industry, function, and automation maturity level.",
};

export default function AgentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
