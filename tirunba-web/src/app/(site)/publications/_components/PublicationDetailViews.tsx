import Button from "@/design-system/buttons";
import PublicationPdfViewer from "./PublicationPdfViewer";
import { publicationCoverUrl, type PublicationRecord } from "@/lib/publications-data";

function PlatformBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full border border-[#d7e7d9] bg-[#eef7ec] px-2.5 py-1 text-[11px] font-semibold text-[#50ac40]">
      {label}
    </span>
  );
}

/** Newspaper / wire-style: newsprint panel, masthead, wide landscape hero */
export function PublicationNewspaperDetail({ item }: { item: PublicationRecord }) {
  return (
    <article className="mx-auto max-w-3xl rounded-lg border border-[#e7e7e7] bg-white p-5 shadow-[0px_16px_32px_0px_rgba(88,92,95,0.1)] sm:p-6">
      <div className="border-b-2 border-[#012730] pb-2">
        <p className="text-center text-[20px] font-black uppercase tracking-[0.12em] text-[#012730] sm:text-[22px]">
          {item.source}
        </p>
        <p className="mt-1 text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-[#5b7575]">
          {item.dateDisplay}
          {item.dateEthiopic ? <span className="text-[#012730]"> · {item.dateEthiopic}</span> : null}
        </p>
      </div>
      <div className="mt-4 mb-4 flex flex-wrap items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={publicationCoverUrl(item.avatarSeed, 80, 80)}
          alt=""
          className="size-9 rounded-sm border border-[#e7e7e7] object-cover"
        />
        <span className="text-[11px] text-[#5b7575]">Desk report</span>
        {item.platform ? <PlatformBadge label={item.platform} /> : null}
      </div>
      <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-md border border-[#e7e7e7] bg-[#f9f9f9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={publicationCoverUrl(item.imageSeed, 1200, 675)}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <h1 className="text-[22px] font-bold leading-snug text-[#012730] sm:text-[26px]">{item.title}</h1>
      <div className="my-4 h-px w-full bg-[#e7e7e7]" aria-hidden />
      {item.excerpt ? <p className="text-[15px] leading-relaxed text-[#5b7575]">{item.excerpt}</p> : null}
      <p className="mt-4 columns-1 text-[14px] leading-[1.65] text-[#012730] sm:columns-2 sm:gap-6">
        Below you can read the full edition as a PDF — same layout we&apos;ll use when your print PDFs are ingested
        from partner platforms.
      </p>
    </article>
  );
}

/** Magazine: glossy cover stack, issue strip, editorial block */
export function PublicationMagazineDetail({ item }: { item: PublicationRecord }) {
  return (
    <article className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-[#e0e0e0] bg-gradient-to-b from-white via-[#fafafa] to-[#f3f3f3] shadow-[0px_20px_50px_-12px_rgba(1,39,48,0.18)]">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#d00416] via-[#012730] to-[#50ac40]" />
      <div className="flex items-center justify-between gap-2 px-4 py-2 sm:px-5">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5b7575]">{item.source}</span>
        <span className="rounded-full bg-[#012730] px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
          Issue · {item.dateDisplay}
        </span>
      </div>
      <div className="relative mx-4 mb-2 mt-1 aspect-[3/4] max-h-[min(68vh,500px)] overflow-hidden rounded-lg bg-neutral-200 shadow-[12px_16px_0_0_rgba(1,39,48,0.06)] sm:mx-5">
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/10 to-white/30" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={publicationCoverUrl(item.imageSeed, 900, 1200)}
          alt=""
          className="absolute inset-0 size-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#012730]/95 via-[#012730]/45 to-transparent px-5 pb-5 pt-20">
          <h1 className="text-[21px] font-bold leading-tight text-white sm:text-[25px]">{item.title}</h1>
        </div>
      </div>
      <div className="space-y-4 px-5 pb-6 pt-2 sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={publicationCoverUrl(item.avatarSeed, 64, 64)}
            alt=""
            className="size-8 rounded-full border-2 border-white object-cover shadow-md"
          />
          <span className="text-[13px] text-[#5b7575]">Editorial desk · {item.source}</span>
        </div>
        {item.excerpt ? (
          <p className="border-l-4 border-[#50ac40] bg-white/80 py-2 pl-4 text-[15px] font-medium leading-relaxed text-[#012730] shadow-sm">
            {item.excerpt}
          </p>
        ) : null}
        <p className="text-[13px] leading-relaxed text-[#5b7575]">
          Flip through the full spread in the PDF viewer below — ideal for double-page magazine layouts from your CMS.
        </p>
      </div>
    </article>
  );
}

/** Book: hardcover panel, catalog metadata, actions */
export function PublicationBookDetail({ item }: { item: PublicationRecord }) {
  const formatLabel = item.bookFormat === "ebook" ? "E-book" : item.bookFormat === "print" ? "Print" : null;

  return (
    <article className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#e7e7e7] bg-[#fdfcfa] shadow-[0px_16px_40px_-8px_rgba(1,39,48,0.12)]">
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[minmax(200px,280px)_1fr] md:items-start">
        <div className="mx-auto w-full max-w-[240px] md:mx-0">
          <div className="relative">
            <div
              className="absolute -left-1 top-2 bottom-2 w-3 rounded-l-sm bg-gradient-to-r from-[#6b5344] via-[#8b6914] to-[#a67c2a] shadow-[inset_-2px_0_4px_rgba(0,0,0,0.2)]"
              aria-hidden
            />
            <div className="relative ml-2 aspect-[2/3] overflow-hidden rounded-r-lg border border-[#e5e0d8] bg-[#2a2420] shadow-[8px_12px_24px_-6px_rgba(1,39,48,0.35)]">
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-black/25 to-transparent" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={publicationCoverUrl(item.imageSeed, 560, 840)}
                alt=""
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {item.platform ? <PlatformBadge label={item.platform} /> : null}
            {formatLabel ? (
              <span className="rounded-md bg-[#e7f5ff] px-2 py-1 text-[11px] font-medium text-[#3fa8be]">{formatLabel}</span>
            ) : null}
          </div>
          <h1 className="text-[24px] font-bold leading-tight text-[#012730] sm:text-[28px]">{item.title}</h1>
          {item.author ? (
            <p className="text-[15px] text-[#5b7575]">
              by <span className="font-semibold text-[#012730]">{item.author}</span>
            </p>
          ) : null}
          <dl className="grid gap-3 border-y border-[#ece8e0] py-4 text-[13px] sm:grid-cols-2">
            <div>
              <dt className="text-[#5b7575]">Publisher</dt>
              <dd className="mt-0.5 font-medium text-[#012730]">{item.source}</dd>
            </div>
            <div>
              <dt className="text-[#5b7575]">Published</dt>
              <dd className="mt-0.5 font-medium text-[#012730]">{item.dateDisplay}</dd>
            </div>
            {item.platform ? (
              <div className="sm:col-span-2">
                <dt className="text-[#5b7575]">Imported via</dt>
                <dd className="mt-0.5 font-medium text-[#012730]">{item.platform}</dd>
              </div>
            ) : null}
          </dl>
          {item.excerpt ? <p className="text-[14px] leading-relaxed text-[#5b7575]">{item.excerpt}</p> : null}
          <p className="text-[13px] leading-relaxed text-[#5b7575]">
            The PDF below can be a sample chapter or full text, depending on what each catalog provides.
          </p>
          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            <Button variant="primary" className="w-full sm:w-auto" href="#">
              Open on platform
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto" href="#">
              Save to library
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function PublicationDetailByType({ item }: { item: PublicationRecord }) {
  const pdfVariant = item.primary === "magazine" ? "magazine" : item.primary === "newspaper" ? "newspaper" : "book";

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {item.primary === "book" ? (
        <PublicationBookDetail item={item} />
      ) : item.primary === "magazine" ? (
        <PublicationMagazineDetail item={item} />
      ) : (
        <PublicationNewspaperDetail item={item} />
      )}
      {item.pdfUrl ? (
        <PublicationPdfViewer src={item.pdfUrl} title={item.title} variant={pdfVariant} />
      ) : (
        <p className="rounded-lg border border-dashed border-[#e7e7e7] bg-white px-4 py-6 text-center text-[13px] text-[#5b7575]">
          No PDF is attached to this publication yet.
        </p>
      )}
    </div>
  );
}
