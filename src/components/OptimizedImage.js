import Image from "next/image";

/**
 * OptimizedImage
 *
 * Performance Optimization: Wraps Next.js Image with best-practice defaults
 * - Automatic WebP/AVIF conversion via Next.js Image pipeline
 * - Lazy loading by default (loading="lazy")
 * - Blur placeholder for perceived performance
 * - Explicit width/height to prevent CLS (Cumulative Layout Shift)
 * - Priority flag for above-the-fold hero images
 */
export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  fill = false,
  quality = 80,
  ...props
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      quality={quality}
      sizes={sizes}
      className={className}
      placeholder="blur"
      blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWUxYjJlIi8+PC9zdmc+"
      {...props}
    />
  );
}
