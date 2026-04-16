import type { Metadata } from "next";
import ServicePlaceholderPage from "@/components/site/ServicePlaceholderPage";
import {
  DISCOVER_PROVIDER_CATEGORIES,
  type DiscoverProviderCategory,
} from "@/lib/discover-providers-data";
import { discoverPlaceholderDescription, serviceForDiscoverPath } from "@/lib/discover-service";
import DiscoverServicesClient from "./_components/DiscoverServicesClient";
import DiscoverProvidersClient from "./_components/DiscoverProvidersClient";
import TourTravelDiscoverClient from "./_components/TourTravelDiscoverClient";

type Props = { searchParams: Promise<{ cat?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { cat } = await searchParams;
  const svc = serviceForDiscoverPath(cat);
  const title = svc ? `${svc.label} — Tirunba` : cat ? `Discover — ${cat}` : "Discover — Tirunba";
  return { title, description: svc?.heroTitle ?? "Discover Tirunba services." };
}

export default async function DiscoverPage({ searchParams }: Props) {
  const { cat } = await searchParams;
  const discoverProviderCat = cat as DiscoverProviderCategory | undefined;
  if (discoverProviderCat && DISCOVER_PROVIDER_CATEGORIES.includes(discoverProviderCat)) {
    return <DiscoverProvidersClient category={discoverProviderCat} />;
  }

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

  if (service.id === "tour") {
    return <TourTravelDiscoverClient />;
  }

  if (service.id === "discover") {
    return <DiscoverServicesClient />;
  }

  return (
    <ServicePlaceholderPage
      eyebrow={service.heroEyebrow}
      title={service.heroTitle}
      description={discoverPlaceholderDescription(service)}
    />
  );
}
