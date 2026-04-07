import type { Metadata } from "next";
import ServicePlaceholderPage from "@/components/site/ServicePlaceholderPage";
import { discoverPlaceholderDescription, serviceForDiscoverPath } from "@/lib/discover-service";

type Props = { searchParams: Promise<{ cat?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { cat } = await searchParams;
  const svc = serviceForDiscoverPath(cat);
  const title = svc ? `${svc.label} — Tirunba` : cat ? `Discover — ${cat}` : "Discover — Tirunba";
  return { title, description: svc?.heroTitle ?? "Discover Tirunba services." };
}

export default async function DiscoverPage({ searchParams }: Props) {
  const { cat } = await searchParams;
  const service = serviceForDiscoverPath(cat);

  if (!service) {
    return (
      <ServicePlaceholderPage
        title={cat ? `Discover — ${cat}` : "Discover"}
        description={
          cat
            ? "This discover category is not linked to a service yet. Use the main Discover tab or pick a service from the strip above."
            : undefined
        }
      />
    );
  }

  return (
    <ServicePlaceholderPage
      eyebrow={service.heroEyebrow}
      title={service.heroTitle}
      description={discoverPlaceholderDescription(service)}
    />
  );
}
