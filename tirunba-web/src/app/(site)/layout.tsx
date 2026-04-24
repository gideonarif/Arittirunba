import SiteChrome from "@/components/site/SiteChrome";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen min-w-0 flex-col bg-[#f9f9f9]">
      <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />
      <SiteChrome>{children}</SiteChrome>
    </div>
  );
}
