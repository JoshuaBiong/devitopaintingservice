import Link from "next/link";

interface CTABannerProps {
  heading: string;
  buttonText?: string;
  href?: string;
}

export default function CTABanner({
  heading,
  buttonText = "Contact Us Today",
  href = "/contact",
}: CTABannerProps) {
  return (
    <section className="bg-navy py-16">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
          {heading}
        </h2>
        <Link
          href={href}
          className="mt-6 inline-block rounded-md bg-gold px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-gold-light"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}
