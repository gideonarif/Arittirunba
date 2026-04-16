import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailBackNav } from "@/design-system/top-navigation";
import { TRAVEL_DISCOVER_TRIPS } from "@/lib/travel-discover-data";

type Props = { params: Promise<{ id: string }> };

export default async function TourTravelDetailPage({ params }: Props) {
  const { id } = await params;
  const trip = TRAVEL_DISCOVER_TRIPS.find((item) => item.id === id);
  if (!trip) notFound();

  const gallery = trip.gallery?.length ? trip.gallery : [trip.image];
  const sameOrganizerTrips = TRAVEL_DISCOVER_TRIPS.filter((item) => item.organizerId === trip.organizerId && item.id !== trip.id).slice(
    0,
    3,
  );
  const periodTitle = trip.thisWeek ? "More Events This Week" : "More Events This Month";
  const periodTrips = TRAVEL_DISCOVER_TRIPS.filter((item) => item.id !== trip.id && (trip.thisWeek ? item.thisWeek : !item.thisWeek)).slice(
    0,
    3,
  );

  return (
    <div className="min-h-screen bg-[#f9f9f9]/50">
      <DetailBackNav href="/discover?cat=travel" label="Tour & Travel" />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <article className="rounded-2xl border border-[#e7e7e7] bg-white p-6 shadow-[0px_16px_40px_-8px_rgba(88,92,95,0.16)] sm:p-8">
              <h1 className="text-[30px] font-bold leading-[38px] text-[#012730]">{trip.title}</h1>
              <div className="mt-3 flex items-center gap-2">
                <span className="flex size-[30px] items-center justify-center rounded-full bg-[#001420] text-[10px] font-semibold text-white">
                  NU
                </span>
                <p className="text-[14px] text-[#001420]">{trip.operator}</p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {gallery.slice(0, 3).map((src, idx) => (
                  <div key={`${trip.id}-gallery-${idx}`} className="relative h-[210px] overflow-hidden rounded-[12px]">
                    <Image src={src} alt={`${trip.title} ${idx + 1}`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 360px" />
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-[10px] bg-[#f9f9f9] px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[20px] font-semibold text-[#012730]">{trip.durationLabel}</p>
                  <p className="text-[28px] font-bold text-[#3fa8be]">{trip.priceBirr.toLocaleString()} ETB</p>
                </div>
              </div>

              <p className="mt-4 text-[15px] text-[#012730]">
                {trip.startDate} - {trip.endDate}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {trip.tags.map((tag) => (
                  <span
                    key={`${trip.id}-${tag}`}
                    className="rounded-[4px] bg-[rgba(80,172,64,0.1)] px-2 py-1 text-[12px] leading-4 text-[var(--color-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {trip.summary ? <p className="mt-5 text-[17px] font-semibold text-[#012730]">{trip.summary}</p> : null}

              {trip.detailBody?.length ? (
                <div className="mt-4 space-y-2">
                  {trip.detailBody.map((line) => (
                    <p key={`${trip.id}-${line}`} className="text-[16px] leading-6 text-[#012730]">
                      {line}
                    </p>
                  ))}
                </div>
              ) : null}

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${trip.phone.replace(/\s+/g, "")}`}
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
            <h2 className="text-[20px] font-semibold text-[#012730]">More from this organizer</h2>
            <p className="mt-1 text-[14px] text-[#5b7575]">{trip.operator}</p>
            <div className="mt-4 flex flex-col gap-3">
              {sameOrganizerTrips.length > 0 ? (
                sameOrganizerTrips.map((item) => (
                  <Link
                    key={item.id}
                    href={`/discover/travel/${item.id}`}
                    className="rounded-xl border border-[#e7e7e7] p-3 transition-colors hover:border-[var(--color-primary)]"
                  >
                    <p className="text-[15px] font-semibold text-[#012730]">{item.title}</p>
                    <p className="mt-1 text-[13px] text-[#5b7575]">
                      {item.startDate} - {item.endDate}
                    </p>
                    <p className="mt-1 text-[14px] font-semibold text-[#3fa8be]">{item.priceBirr.toLocaleString()} ETB</p>
                  </Link>
                ))
              ) : (
                <p className="text-[14px] text-[#5b7575]">No additional trips from this organizer yet.</p>
              )}
            </div>
          </aside>
        </div>

        <section className="rounded-2xl border border-[#e7e7e7] bg-white p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[24px] font-semibold text-[#012730]">{periodTitle}</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {periodTrips.map((item) => (
              <Link
                key={item.id}
                href={`/discover/travel/${item.id}`}
                className="overflow-hidden rounded-xl border border-[#e7e7e7] transition-colors hover:border-[var(--color-primary)]"
              >
                <div className="relative h-[180px] w-full">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 380px" />
                </div>
                <div className="space-y-2 p-3">
                  <p className="text-[16px] font-semibold leading-6 text-[#012730]">{item.title}</p>
                  <p className="text-[13px] text-[#5b7575]">
                    {item.startDate} - {item.endDate}
                  </p>
                  <p className="text-[16px] font-bold text-[#3fa8be]">{item.priceBirr.toLocaleString()} ETB</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
