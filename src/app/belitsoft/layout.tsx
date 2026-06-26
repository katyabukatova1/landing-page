import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import { BelitsoftHeader } from "@/components/belitsoft/Header";
import { BelitsoftFooter } from "@/components/belitsoft/Footer";
import "@/styles/belitsoft-theme.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Belitsoft | Enterprise AI Agents",
    template: "%s | Belitsoft AI Agents",
  },
  description:
    "Belitsoft builds enterprise AI agents for workflow automation. Insurance, healthcare, finance, distribution, retail, logistics, and education.",
};

export default function BelitsoftLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`theme-belitsoft font-belitsoft ${openSans.variable}`}>
      <BelitsoftHeader />
      <main>{children}</main>
      <BelitsoftFooter />
    </div>
  );
}
