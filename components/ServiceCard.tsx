import Link from "next/link";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  showCTA?: boolean;
}

export default function ServiceCard({
  icon,
  title,
  description,
  showCTA = false,
}: ServiceCardProps) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
        {icon}
      </div>
      <h3 className="font-heading text-xl font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
        {description}
      </p>
      {showCTA && (
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-md bg-gold px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-gold-light"
        >
          Get a Quote
        </Link>
      )}
    </div>
  );
}
