import { Noto_Sans_Ethiopic } from "next/font/google";
import LibraryPageClient from "./LibraryPageClient";

const notoEthiopic = Noto_Sans_Ethiopic({
  weight: "400",
  subsets: ["ethiopic"],
  display: "swap",
});

export default function LibraryPage() {
  return <LibraryPageClient ethiopicClassName={notoEthiopic.className} />;
}
