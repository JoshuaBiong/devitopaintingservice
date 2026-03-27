interface HeroBannerProps {
  title: string;
  subtitle?: string;
}

export default function HeroBanner({ title, subtitle }: HeroBannerProps) {
  return (
    <section className="relative bg-navy py-20 sm:py-28">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/hero-paint/1920/600')] bg-cover bg-center opacity-20" />
      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-300">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
