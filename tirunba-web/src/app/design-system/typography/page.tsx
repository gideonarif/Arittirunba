/**
 * Arif Design System — Typography System page
 * Mirrors the Figma frame: node-id=2004-151
 * Font: Poppins only (all other fonts discarded per project spec)
 */

const imgFigrLogo =
  "http://localhost:3845/assets/f5662f93a3add389136aef246af3615bce7f3c51.svg";

/* ─── Type scale data ───────────────────────────────────────────────────── */

interface TypeStyle {
  token: string;
  sample: string;
  size: string;
  lineHeight: string;
  weight: string;
  weightClass: string; // Tailwind font-weight class
  fontSize: string;    // Tailwind text-* class (arbitrary)
  leading: string;     // Tailwind leading-* class (arbitrary)
}

const typeScale: TypeStyle[] = [
  {
    token:       "Poppins/Display/Very Big",
    sample:      "AaBbCc",
    size:        "72px",
    lineHeight:  "88px",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[72px]",
    leading:     "leading-[88px]",
  },
  {
    token:       "Poppins/Display/Big",
    sample:      "AaBbCc",
    size:        "48px",
    lineHeight:  "56px",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[48px]",
    leading:     "leading-[56px]",
  },
  {
    token:       "Poppins/Display/Medium",
    sample:      "AaBbCc",
    size:        "36px",
    lineHeight:  "44px",
    weight:      "Poppins Bold",
    weightClass: "font-bold",
    fontSize:    "text-[36px]",
    leading:     "leading-[44px]",
  },
  {
    token:       "Poppins/Display/Small",
    sample:      "AaBbCc",
    size:        "32px",
    lineHeight:  "40px",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[32px]",
    leading:     "leading-[40px]",
  },
  {
    token:       "Poppins/Heading/H1",
    sample:      "AaBbCc",
    size:        "24px",
    lineHeight:  "32px",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[24px]",
    leading:     "leading-[32px]",
  },
  {
    token:       "Poppins/Heading/H2",
    sample:      "AaBbCc",
    size:        "20px",
    lineHeight:  "24px",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[20px]",
    leading:     "leading-[24px]",
  },
  {
    token:       "Poppins/Paragraph/P1",
    sample:      "AaBbCc",
    size:        "16px",
    lineHeight:  "24px",
    weight:      "Poppins Regular",
    weightClass: "font-normal",
    fontSize:    "text-[16px]",
    leading:     "leading-[24px]",
  },
  {
    token:       "Poppins/Heading/H3",
    sample:      "AaBbCc",
    size:        "16px",
    lineHeight:  "20px",
    weight:      "Poppins Regular",
    weightClass: "font-normal",
    fontSize:    "text-[16px]",
    leading:     "leading-[20px]",
  },
  {
    token:       "Poppins/Heading/H4",
    sample:      "AaBbCc",
    size:        "14px",
    lineHeight:  "18px",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[14px]",
    leading:     "leading-[18px]",
  },
  {
    token:       "Poppins/Paragraph/P2",
    sample:      "AaBbCc",
    size:        "14px",
    lineHeight:  "18px",
    weight:      "Poppins Regular",
    weightClass: "font-normal",
    fontSize:    "text-[14px]",
    leading:     "leading-[18px]",
  },
  {
    token:       "Poppins/Label/Large",
    sample:      "AaBbCc",
    size:        "14px",
    lineHeight:  "Auto",
    weight:      "Poppins Regular",
    weightClass: "font-normal",
    fontSize:    "text-[14px]",
    leading:     "leading-normal",
  },
  {
    token:       "Poppins/Paragraph/P3",
    sample:      "AaBbCc",
    size:        "12px",
    lineHeight:  "16px",
    weight:      "Poppins Regular",
    weightClass: "font-normal",
    fontSize:    "text-[12px]",
    leading:     "leading-[16px]",
  },
  {
    token:       "Poppins/Label/Medium",
    sample:      "AaBbCc",
    size:        "12px",
    lineHeight:  "Auto",
    weight:      "Poppins SemiBold",
    weightClass: "font-semibold",
    fontSize:    "text-[12px]",
    leading:     "leading-normal",
  },
  {
    token:       "Poppins/Label/Small",
    sample:      "AaBbCc",
    size:        "10px",
    lineHeight:  "Auto",
    weight:      "Poppins Regular",
    weightClass: "font-normal",
    fontSize:    "text-[10px]",
    leading:     "leading-normal",
  },
];

/* ─── Sub-components ────────────────────────────────────────────────────── */

function TypeMeta({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-[12px] shrink-0">
      <span className="font-normal text-[#5e5e5e]">{label}: </span>
      <span className="font-bold text-black">{value}</span>
    </p>
  );
}

function TypeCard({ style }: { style: TypeStyle }) {
  return (
    <div
      className="flex flex-col gap-3 p-5 bg-white rounded-[20px] w-full"
      style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
    >
      <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
        {style.token}
      </p>

      <div className="bg-[#f6f8fa] border border-black/10 rounded-lg overflow-hidden w-full">
        <div className="flex flex-col pt-4">
          {/* Sample text */}
          <div className="px-2 pb-2">
            <p
              className={`${style.fontSize} ${style.leading} ${style.weightClass} text-black uppercase whitespace-nowrap`}
            >
              {style.sample}
            </p>
          </div>

          {/* Metadata row */}
          <div className="bg-white flex flex-wrap gap-x-7 gap-y-1 px-3 py-1.5">
            <TypeMeta label="Font Family" value={style.weight} />
            <TypeMeta label="Font Size"   value={style.size} />
            <TypeMeta label="Line Height" value={style.lineHeight} />
            <TypeMeta label="Letter Spacing" value="0%" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function TypographySystemPage() {
  const sampleText =
    "Juxtaposing sleek typography with vibrant hues, the quirky zebra dances amidst carefully crafted patterns.";

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left sidebar — info panel */}
      <aside className="flex flex-col gap-4 p-[17px] border border-black/10 bg-white overflow-hidden shrink-0 w-[310px]">
        {/* figr logo */}
        <div className="h-[37px] w-[54px] relative shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgFigrLogo} alt="figr logo" className="w-full h-full object-contain" />
        </div>

        <p className="text-[40px] font-extrabold leading-none text-black">
          Typography
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          The typography system is one of the most foundational parts of any
          interface design. If your users are unable to read your content, you
          can say goodbye to them immediately. That&apos;s why even a
          rudimentary understanding of typography means you can determine for
          yourself the best fonts for modern UI design.
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          <span className="font-bold text-black">Heading : </span>
          Your brand color defines the interface&apos;s feel and elicits
          emotion, used consistently across interactive elements.
        </p>

        <p className="text-[16px] font-normal text-[#7f7f7f]">
          <span className="font-bold text-black">Body : </span>
          Gray is foundational in UI design, used for text, form fields,
          backgrounds, and dividers.
        </p>

        <p className="text-[16px] font-bold text-black">
          These are the values you will be able to use throughout the project
        </p>
      </aside>

      {/* Main content */}
      <main className="flex-1 border border-black/10 bg-white overflow-hidden py-10 px-4">
        <div
          className="flex flex-col gap-4 p-4 rounded-[24px]"
          style={{ backgroundColor: "#f3e7ff" }}
        >
          {/* ── Fonts card ───────────────────────────────────────── */}
          <div
            className="flex flex-col gap-3 p-5 bg-white rounded-[20px] w-full"
            style={{ boxShadow: "0px 3px 50px 0px rgba(0,0,0,0.07)" }}
          >
            <p className="text-[12px] font-semibold uppercase tracking-wide text-black shrink-0">
              Fonts
            </p>

            {/* Single Poppins showcase */}
            <div className="border border-black/10 rounded-lg overflow-hidden w-fit">
              <div className="flex flex-col p-4 bg-white">
                <div className="px-2 py-1.5">
                  <p className="text-[12px] text-[#2d3339] font-normal">Font: 3</p>
                  <p className="text-[14px] text-black font-bold">Poppins</p>
                </div>
                <div className="flex flex-col gap-1 pt-8 italic whitespace-nowrap">
                  <p className="text-[60px] text-black leading-none">AaBbCc</p>
                  <p className="text-[14px] text-[#2d3339] max-w-[280px] whitespace-normal">
                    {sampleText}
                  </p>
                  <p className="text-[14px] text-[#2d3339]">0123456789</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Type scale cards ─────────────────────────────────── */}
          {typeScale.map((style) => (
            <TypeCard key={style.token} style={style} />
          ))}
        </div>
      </main>
    </div>
  );
}
