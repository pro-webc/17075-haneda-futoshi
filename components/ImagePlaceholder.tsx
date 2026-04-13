interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}

export default function ImagePlaceholder({
  src,
  alt,
  className = "",
  fill,
  width,
  height,
}: ImagePlaceholderProps) {
  if (src) {
    return fill ? (
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    ) : (
      <img
        src={src}
        alt={alt}
        className={className}
        width={width}
        height={height}
      />
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-neutral-200 ${className}`}
      style={
        fill
          ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
          : { width, height }
      }
      role="img"
      aria-label={alt}
    >
      <span className="px-4 text-center text-sm text-neutral-500">{alt}</span>
    </div>
  );
}
