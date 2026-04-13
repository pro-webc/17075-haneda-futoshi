import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  catchphrase?: string;
  subtitle?: string;
  location?: string;
  breadcrumbs: Breadcrumb[];
  imageAlt: string;
}

export default function PageHero({
  title,
  catchphrase,
  subtitle,
  location,
  breadcrumbs,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[clamp(18rem,45dvh,28rem)] items-center overflow-hidden">
      <div className="hero-bg-animate absolute inset-0">
        <ImagePlaceholder alt={imageAlt} fill className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.01_200/0.72)] via-[oklch(0.14_0.01_200/0.55)] to-[oklch(0.14_0.01_200/0.38)]" />

      <nav
        className="absolute left-0 right-0 top-20 z-10 mx-auto max-w-[var(--container-content)] px-6"
        aria-label="パンくずリスト"
      >
        <ol className="hero-title-animate flex flex-wrap items-center gap-1.5 text-sm text-white/60">
          {breadcrumbs.map((crumb, i) => (
            <li key={i} className="flex items-center gap-1.5 whitespace-nowrap">
              {i > 0 && (
                <span aria-hidden="true" className="text-white/40">
                  &gt;
                </span>
              )}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-white"
                  style={{ transitionDuration: "var(--duration-fast)" }}
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white/80">{crumb.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <div className="relative z-10 mx-auto w-full max-w-[var(--container-content)] px-6 py-28 text-center">
        <h1 className="hero-title-animate text-3xl font-bold tracking-tight text-white">
          {title}
        </h1>
        {catchphrase && (
          <p
            className="hero-sub-animate mt-4 text-xl text-white/90"
            style={{ letterSpacing: "0.12em" }}
          >
            {catchphrase}
          </p>
        )}
        {subtitle && (
          <p className="hero-sub-animate mx-auto mt-4 max-w-[38rem] text-base leading-relaxed text-white/75">
            {subtitle}
          </p>
        )}
        {location && (
          <p className="hero-sub-animate mt-3 text-sm text-white/50">
            {location}
          </p>
        )}
      </div>
    </section>
  );
}
