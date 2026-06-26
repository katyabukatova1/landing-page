import { BelitsoftAgentDetail, belitsoftAgentSlugs } from "@/components/belitsoft/AgentDetail";

export function generateStaticParams() {
  return belitsoftAgentSlugs();
}

export default function Page({ params }: { params: { slug: string } }) {
  return <BelitsoftAgentDetail slug={params.slug} />;
}
