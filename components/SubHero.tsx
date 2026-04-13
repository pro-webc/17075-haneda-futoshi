import ImagePlaceholder from "./ImagePlaceholder";

interface SubHeroProps {
  title: string;
  subtitle?: string;
  imageAlt: string;
  imageSrc?: string;
}

export default function SubHero({
  title,
  subtitle,
  imageAlt,
  imageSrc,
}: SubHeroProps) {
  return (
    <section className="relative flex min-h-[clamp(16rem,35dvh,24rem)] items-center justify-center overflow-hidden">
      <ImagePlaceholder
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.12_0.01_200/0.7)] via-[oklch(0.15_0.01_200/0.5)] to-[oklch(0.15_0.01_200/0.35)]" />
      <div className="relative z-10 px-6 py-24 text-center">
        <h1 className="hero-title-animate text-3xl font-bold tracking-tight text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="hero-sub-animate mt-4 text-lg text-white/80">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
