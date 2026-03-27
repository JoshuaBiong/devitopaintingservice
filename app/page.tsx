import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTABanner from "@/components/CTABanner";

const serviceOverview = [
  {
    title: "Residential Painting",
    description: "Transform your home with expert interior and exterior painting tailored to your style.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    title: "Commercial Painting",
    description: "Professional painting for offices, retail spaces, and commercial properties across NSW.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Interior Painting",
    description: "Refresh every room with clean lines, smooth finishes, and colours you'll love.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm0 8a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    title: "Exterior Painting",
    description: "Protect and beautify your property with durable, weather-resistant exterior coatings.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    title: "Feature Walls",
    description: "Add character and impact with custom feature walls, textures, and statement finishes.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: "Roof Painting",
    description: "Extend the life and lift the look of your roof with professional roof painting services.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote: "De Vito Painting did an incredible job on our home. The attention to detail was second to none, and they finished ahead of schedule. Highly recommend!",
    name: "Sarah M.",
    suburb: "Castle Hill, NSW",
  },
  {
    quote: "We hired them for our office repaint and couldn't be happier. Professional, tidy, and the result speaks for itself. Will definitely use again.",
    name: "James T.",
    suburb: "Parramatta, NSW",
  },
  {
    quote: "From colour consultation to the final coat, the team was fantastic. Our feature wall is the highlight of the house. Five stars!",
    name: "Lisa & Mark R.",
    suburb: "Baulkham Hills, NSW",
  },
];

const trustPoints = [
  { title: "Licensed & Insured", desc: "Fully licensed and insured for your peace of mind." },
  { title: "Free Quotes", desc: "No obligation quotes — transparent pricing with no hidden costs." },
  { title: "Quality Guaranteed", desc: "We stand behind every job with a quality workmanship guarantee." },
  { title: "NSW Local", desc: "Proudly servicing homes and businesses across NSW." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy py-24 sm:py-32">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/devito-hero/1920/800')] bg-cover bg-center opacity-15" />
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Premium Painting Services Across NSW
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            Quality craftsmanship, honest service, and stunning results —
            from a family-run team you can trust.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-md bg-gold px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-gold-light"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/gallery"
              className="rounded-md border-2 border-white px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-white/10"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-navy sm:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-charcoal/70">
            From residential homes to commercial properties, we deliver professional results every time.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceOverview.map((svc) => (
              <ServiceCard
                key={svc.title}
                icon={svc.icon}
                title={svc.title}
                description={svc.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-navy sm:text-4xl">
            Why Choose Us
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((tp) => (
              <div key={tp.title} className="text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                  <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-heading text-lg font-bold text-navy">{tp.title}</h3>
                <p className="mt-1 text-sm text-charcoal/70">{tp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-bold text-navy sm:text-4xl">
            What Our Clients Say
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard
                key={t.name}
                quote={t.quote}
                name={t.name}
                suburb={t.suburb}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner heading="Ready to Transform Your Space?" buttonText="Contact Us Today" />
    </>
  );
}
