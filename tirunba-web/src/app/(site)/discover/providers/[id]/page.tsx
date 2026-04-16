import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import { DISCOVER_PROVIDER_DATA, DISCOVER_PROVIDER_LABELS } from "@/lib/discover-providers-data";

type Props = { params: Promise<{ id: string }> };

export default async function DiscoverProviderDetailPage({ params }: Props) {
  const { id } = await params;
  const provider = DISCOVER_PROVIDER_DATA.find((item) => item.id === id);
  if (!provider) notFound();

  const gallery = provider.gallery?.length ? provider.gallery : [provider.image, provider.image];
  const sameTypeProviders = DISCOVER_PROVIDER_DATA.filter((item) => item.type === provider.type && item.id !== provider.id).slice(0, 3);
  const moreProviders = DISCOVER_PROVIDER_DATA.filter((item) => item.category === provider.category && item.id !== provider.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f9f9f9]/50">
      <DetailBackNav href={`/discover?cat=${provider.category}`} label={DISCOVER_PROVIDER_LABELS[provider.category]} />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <article className="rounded-2xl border border-[#e7e7e7] bg-white p-6 shadow-[0px_16px_40px_-8px_rgba(88,92,95,0.16)] sm:p-8">
              <p className="text-[24px] font-semibold text-[#012730]">{provider.type}</p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {gallery.slice(0, 3).map((src, idx) => (
                  <div key={`${provider.id}-gallery-${idx}`} className="relative h-[220px] overflow-hidden rounded-[12px]">
                    <Image
                      src={src}
                      alt={`${provider.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 360px"
                    />
                  </div>
                ))}
              </div>

              <h1 className="mt-6 text-[42px] font-semibold leading-[50px] text-[#012730]">{provider.name}</h1>
              <p className="mt-4 text-[24px] leading-9 text-[#012730]">
                {provider.summary ?? `${provider.name} provides trusted ${provider.type.toLowerCase()} services.`}
              </p>

              <div className="mt-5 rounded-[10px] bg-[#f9f9f9] px-4 py-3">
                <div className="flex flex-wrap items-center gap-5 text-[20px]">
                  <span className={provider.isOpen ? "text-[var(--color-primary)]" : "text-[#d00416]"}>
                    {provider.isOpen ? "Open" : "Closed"}
                  </span>
                  <span className="text-[#5b7575]">{provider.location}</span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={provider.phone ? `tel:${provider.phone.replace(/\s+/g, "")}` : undefined}
                  className="flex h-12 items-center justify-center rounded-[10px] bg-[var(--color-primary)] text-[16px] font-semibold text-white"
                >
                  Call
                </a>
                <button
                  type="button"
                  className="h-12 rounded-[10px] border border-[#e7e7e7] bg-white text-[16px] font-semibold text-[#012730]"
                >
                  Book
                </button>
              </div>
            </article>
          </div>

          <aside className="h-fit rounded-2xl border border-[#e7e7e7] bg-white p-6">
            <h2 className="text-[20px] font-semibold text-[#012730]">More {provider.type} providers</h2>
            <div className="mt-4 flex flex-col gap-3">
              {sameTypeProviders.length > 0 ? (
                sameTypeProviders.map((item) => (
                  <Link
                    key={item.id}
                    href={`/discover/providers/${item.id}`}
                    className="rounded-xl border border-[#e7e7e7] p-3 transition-colors hover:border-[var(--color-primary)]"
                  >
                    <p className="text-[15px] font-semibold text-[#012730]">{item.name}</p>
                    <p className="mt-1 text-[13px] text-[#5b7575]">{item.location}</p>
                  </Link>
                ))
              ) : (
                <p className="text-[14px] text-[#5b7575]">No additional providers in this type yet.</p>
              )}
            </div>
          </aside>
        </div>

        <section className="rounded-2xl border border-[#e7e7e7] bg-white p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[24px] font-semibold text-[#012730]">More Services Nearby</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {moreProviders.map((item) => (
              <Link
                key={item.id}
                href={`/discover/providers/${item.id}`}
                className="overflow-hidden rounded-xl border border-[#e7e7e7] transition-colors hover:border-[var(--color-primary)]"
              >
                <div className="relative h-[180px] w-full">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 380px" />
                </div>
                <div className="space-y-2 p-3">
                  <span className="inline-flex h-[22px] items-center rounded-[4px] bg-[rgba(80,172,64,0.1)] px-2 text-[12px] text-[var(--color-primary)]">
                    {item.type}
                  </span>
                  <p className="text-[16px] font-semibold leading-6 text-[#012730]">{item.name}</p>
                  <p className="text-[13px] text-[#5b7575]">{item.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
