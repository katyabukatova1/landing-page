import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { AppChrome } from "@/components/AppChrome";
import { organizationSchema, JsonLd } from "@/lib/schema";
import "./globals.css";

const ibmSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
});

const ibmSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-ibm-plex-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Meridian AI Engineering | Enterprise AI Agents",
    template: "%s | Meridian AI Engineering",
  },
  description:
    "Enterprise AI engineering for workflow automation. AI agents for insurance, healthcare, finance, distribution, retail, logistics, and education.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${ibmSans.variable} ${ibmSerif.variable}`}>
      <head>
        <JsonLd data={organizationSchema()} />
      </head>
      <body className="font-sans antialiased">
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
