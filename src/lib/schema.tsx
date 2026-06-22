export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Meridian AI Engineering",
    url: "https://meridian-ai.com",
    logo: "https://meridian-ai.com/logo.png",
    description:
      "Enterprise AI engineering company specializing in production AI agent development across insurance, healthcare, finance, logistics, and education.",
    foundingDate: "2018",
    numberOfEmployees: { "@type": "QuantitativeValue", value: 120 },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New York",
      addressCountry: "US",
    },
    sameAs: [
      "https://linkedin.com/company/meridian-ai-engineering",
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "AI Agents",
      "Enterprise Software",
    ],
  };
}

export function caseStudySchema(caseStudy: {
  title: string;
  slug: string;
  background: string;
  industry: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: caseStudy.title,
    url: `https://meridian-ai.com/cases/${caseStudy.slug}`,
    description: caseStudy.background,
    articleSection: caseStudy.industry,
    author: {
      "@type": "Organization",
      name: "Meridian AI Engineering",
    },
    publisher: {
      "@type": "Organization",
      name: "Meridian AI Engineering",
    },
  };
}

export function articleSchema(article: {
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  publishedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    url: `https://meridian-ai.com/insights/${article.slug}`,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Meridian AI Engineering",
    },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
