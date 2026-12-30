import Image from "next/image";
import SiteFooter from "@/components/shared/SiteFooter";
import SiteHeader from "@/components/shared/SiteHeader";
import OnkGallery from "@/components/onk/OnkGallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ONK Collection",
  description: "Fall 2024 ceramics collection — The ONK Collection by Maya Kiernan.",
  openGraph: {
    title: "ONK Collection | Maya Kiernan",
    description: "Fall 2024 ceramics collection — The ONK Collection by Maya Kiernan.",
    images: [{ url: "/onk/main-image.jpg", width: 1200, height: 630, alt: "ONK Collection" }],
  },
};

export default function OnkPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <div className="flex items-end justify-between gap-4 px-[var(--edge)] py-[4vw]">
          <h1 className="text-[10vw] leading-[.84] font-extrabold uppercase tracking-[-.075em]">
            The ONK<br />Collection
          </h1>
          <p className="text-right text-sm font-medium md:text-xl">Ceramics<br />Fall 2024</p>
        </div>
        <div className="relative aspect-[1.55] w-full md:aspect-[2.4]">
          <Image src="/onk/main-image.jpg" alt="Red-spotted ONK pitchers and a lidded jar in dappled sunlight"
            fill preload sizes="100vw" className="object-cover object-[center_64%]" />
        </div>
        <OnkGallery />
      </main>
      <SiteFooter />
    </>
  );
}
