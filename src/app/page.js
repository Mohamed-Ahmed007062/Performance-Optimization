import dynamic from "next/dynamic";
import Link from "next/link";
import OptimizedImage from "@/components/OptimizedImage";

// ── Dynamic Imports ────────────────────────────────────────────
// Performance Optimization: Code-split below-the-fold sections
// These components only load when needed, reducing initial bundle size
const LazySection = dynamic(() => import("@/components/LazySection"), {
  ssr: true,
});

// ── Feature Data ───────────────────────────────────────────────
const features = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    description:
      "Sub-second load times with optimized images, lazy loading, and aggressive caching strategies.",
  },
  {
    icon: "🖼️",
    title: "Image Optimization",
    description:
      "Automatic WebP/AVIF conversion, responsive srcset, blur placeholders, and lazy loading for all images.",
  },
  {
    icon: "📦",
    title: "Bundle Optimization",
    description:
      "Tree-shaken, code-split, and minified bundles. Only ship the JavaScript your users actually need.",
  },
  {
    icon: "💾",
    title: "Smart Caching",
    description:
      "Service Worker with cache-first strategy. Immutable cache headers for static assets up to 1 year.",
  },
  {
    icon: "🎨",
    title: "Critical CSS",
    description:
      "Inlined critical styles, deferred non-essential CSS, and font-display: swap for zero layout shift.",
  },
  {
    icon: "📱",
    title: "Mobile First",
    description:
      "Responsive design that adapts beautifully from mobile to 4K. Touch-optimized interactions.",
  },
];

const stats = [
  { value: "99+", label: "Performance Score" },
  { value: "<1s", label: "Load Time" },
  { value: "0", label: "Layout Shifts" },
  { value: "100%", label: "Accessibility" },
];

const projects = [
  {
    title: "SaaS Dashboard",
    category: "Web Application",
    image: "/images/project-1.png",
  },
  {
    title: "E-Commerce App",
    category: "Mobile Design",
    image: "/images/project-2.png",
  },
  {
    title: "Social Platform",
    category: "Web Design",
    image: "/images/project-3.png",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero Section ──────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        id="hero"
      >
        {/* Background Image - Priority loaded (above the fold) */}
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src="/images/hero-banner.png"
            alt="Abstract digital art background"
            fill
            priority={true}
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-surface-950/80 via-surface-950/60 to-surface-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/20 to-transparent" />
        </div>

        {/* Decorative glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-500/15 rounded-full blur-[100px] animate-glow-pulse delay-500" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-fade-up">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-500/10 text-primary-400 border border-primary-500/20 mb-8">
                Performance Optimized
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-up delay-100">
              Build{" "}
              <span className="gradient-text">Blazing Fast</span>
              <br />
              Web Experiences
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-surface-100/60 max-w-2xl mx-auto leading-relaxed animate-fade-up delay-200">
              We craft high-performance websites that score{" "}
              <strong className="text-primary-400">99+ on Lighthouse</strong>.
              Every millisecond matters. Every pixel is optimized.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-300">
              <Link
                href="/portfolio"
                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl hover:from-primary-500 hover:to-primary-400 transition-all duration-300 shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5"
                id="hero-cta-primary"
              >
                View Our Work
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
                id="hero-cta-secondary"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up delay-500">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card text-center py-6"
              >
                <div className="text-3xl sm:text-4xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-surface-100/50 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Section ──────────────────────────────────── */}
      <section className="py-24 lg:py-32" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LazySection className="text-center mb-16" id="features-header">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-500/10 text-accent-400 border border-accent-500/20 mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Performance{" "}
              <span className="gradient-text">Optimizations</span>
            </h2>
            <p className="mt-4 text-surface-100/50 text-lg max-w-2xl mx-auto">
              Every technique we use is battle-tested and recommended by Google
              Lighthouse for maximum web performance.
            </p>
          </LazySection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <LazySection
                key={feature.title}
                className={`glass-card group cursor-default delay-${
                  (i + 1) * 100
                }`}
                id={`feature-${i}`}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white group-hover:text-primary-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="mt-2 text-surface-100/50 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </LazySection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio Preview ─────────────────────────────────── */}
      <section
        className="py-24 lg:py-32 bg-surface-900/30"
        id="portfolio-preview"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LazySection className="text-center mb-16" id="portfolio-header">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-500/10 text-primary-400 border border-primary-500/20 mb-4">
              Our Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h2>
          </LazySection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <LazySection
                key={project.title}
                className={`group delay-${(i + 1) * 100}`}
                id={`project-card-${i}`}
              >
                <div className="glass rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary-500/10 group-hover:-translate-y-2">
                  <div className="relative h-56 sm:h-64 overflow-hidden">
                    {/* Lazy-loaded image */}
                    <OptimizedImage
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs text-primary-400 font-medium uppercase tracking-wider">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-primary-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </LazySection>
            ))}
          </div>

          <LazySection className="text-center mt-12" id="portfolio-cta">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 glass text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300 group"
            >
              View All Projects
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </LazySection>
        </div>
      </section>

      {/* ── CTA Section ───────────────────────────────────────── */}
      <section className="py-24 lg:py-32" id="cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LazySection id="cta-content">
            <div className="relative glass rounded-3xl p-12 md:p-16 text-center overflow-hidden">
              {/* Decorative glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/20 rounded-full blur-[128px]" />

              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
                  Ready to{" "}
                  <span className="gradient-text">Optimize?</span>
                </h2>
                <p className="mt-4 text-surface-100/50 text-lg max-w-xl mx-auto">
                  Let&apos;s build something fast, beautiful, and unforgettable
                  together. Your users deserve the best experience.
                </p>
                <Link
                  href="/contact"
                  className="mt-8 inline-block px-10 py-4 bg-gradient-to-r from-primary-600 to-accent-500 text-white font-semibold rounded-xl hover:from-primary-500 hover:to-accent-400 transition-all duration-300 shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5"
                  id="cta-button"
                >
                  Start Your Project
                </Link>
              </div>
            </div>
          </LazySection>
        </div>
      </section>
    </>
  );
}
