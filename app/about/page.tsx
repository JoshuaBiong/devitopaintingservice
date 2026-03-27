import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about De Vito Painting Services — a family-run NSW painting business built on quality, integrity, reliability, and craftsmanship.",
};

const values = [
  {
    title: "Quality",
    description: "We use premium materials and meticulous techniques to deliver results that last.",
  },
  {
    title: "Integrity",
    description: "Honest pricing, clear communication, and no shortcuts — ever.",
  },
  {
    title: "Reliability",
    description: "We show up on time, stick to the schedule, and deliver on our promises.",
  },
  {
    title: "Craftsmanship",
    description: "Every brushstroke reflects our pride in the trade and respect for your property.",
  },
];

export default function AboutPage() {
  return (
    <>
      <HeroBanner
        title="About Us"
        subtitle="The story behind De Vito Painting Services."
      />

      {/* Story */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              A Family-Run NSW Painting Business
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              De Vito Painting Services was founded on a simple belief: every home and
              business deserves a finish they can be proud of. With deep roots in the
              painting trade and a strong Italian-heritage work ethic, we bring
              professionalism, reliability, and attention to detail to every project we
              take on.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              Based in NSW, we&apos;ve built our reputation on doing the job right the
              first time — no cutting corners, no hidden costs. Whether it&apos;s a cosy
              living room refresh or a full commercial repaint, our experienced team
              treats your property like it&apos;s our own.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-navy sm:text-4xl">
            Our Values
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-heading text-lg font-bold text-navy">{v.title}</h3>
                <p className="mt-1 text-sm text-charcoal/70">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 rounded-full bg-white px-6 py-3 shadow-md">
              <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm font-semibold text-navy">Fully Licensed</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-6 py-3 shadow-md">
              <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm font-semibold text-navy">Fully Insured</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-6 py-3 shadow-md">
              <svg className="h-5 w-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm font-semibold text-navy">Quality Guaranteed</span>
            </div>
          </div>
        </div>
      </section>

      <CTABanner heading="Let's Work Together" buttonText="Get a Free Quote" />
    </>
  );
}
