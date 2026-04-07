import { notFound } from "next/navigation";
import { PublicationDetailByType } from "../_components/PublicationDetailViews";
import { DetailBackNav } from "@/design-system/top-navigation";
import { PUBLICATIONS_MOCK } from "@/lib/publications-data";

export default async function PublicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = PUBLICATIONS_MOCK.find((p) => p.id === id);
  if (!item) notFound();

  return (
    <div className="min-h-screen bg-[#f9f9f9]">
      <DetailBackNav href="/publications" label="Publications" />
      <div className="px-4 py-8 sm:px-8 lg:px-[100px]">
        <PublicationDetailByType item={item} />
      </div>
    </div>
  );
}
