import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import GalleryGrid from "@/components/GalleryGrid";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse our portfolio of completed painting projects across NSW — residential, commercial, interior, and exterior.",
};

export default function GalleryPage() {
  return (
    <>
      <HeroBanner
        title="Our Work"
        subtitle="Browse our portfolio of completed projects across NSW."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>

      <CTABanner heading="Like What You See?" buttonText="Get a Free Quote" />
    </>
  );
}
