import OptimizedImage from "@/components/OptimizedImage";
import LazySection from "@/components/LazySection";

export const metadata = {
  title: "Portfolio",
  description:
    "Explore NexaFlow's portfolio of high-performance websites and web applications. Each project scores 99+ on Google Lighthouse.",
};

const categories = ["All", "Web Design", "Web App", "Mobile", "Branding"];

const projects = [
  {
    title: "SaaS Analytics Dashboard",
    category: "Web App",
    description:
      "Real-time analytics platform with interactive charts and data visualization.",
    image: "/images/project-1.png",
    tech: ["Next.js", "D3.js", "Tailwind"],
    score: 99,
  },
  {
    title: "Luxury Fashion Store",
    category: "Web Design",
    description:
      "High-end e-commerce experience with immersive product showcases.",
    image: "/images/project-2.png",
    tech: ["React", "Shopify", "GSAP"],
    score: 98,
  },
  {
    title: "Social Media Platform",
    category: "Web App",
    description:
      "Scalable social platform with real-time feeds and rich media support.",
    image: "/images/project-3.png",
    tech: ["Next.js", "Socket.io", "Redis"],
    score: 97,
  },
  {
    title: "Portfolio Grid Showcase",
    category: "Web Design",
    description:
      "A beautifully crafted portfolio with masonry layout and smooth transitions.",
    image: "/images/portfolio-grid.png",
    tech: ["Astro", "Tailwind", "Framer"],
    score: 100,
  },
  {
    title: "Creative Agency Site",
    category: "Branding",
    description:
      "Award-winning agency website with bold typography and animations.",
    image: "/images/hero-banner.png",
    tech: ["Next.js", "Three.js", "CSS"],
    score: 99,
  },
  {
    title: "Productivity Platform",
    category: "Mobile",
    description:
      "Cross-platform task management app with offline-first architecture.",
    image: "/images/about-banner.png",
    tech: ["React Native", "SQLite", "Node"],
    score: 96,
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="pt-32 pb-16" id="portfolio-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-500/10 text-primary-400 border border-primary-500/20 mb-6 animate-fade-up">
            Our Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold animate-fade-up delay-100">
            Projects We&apos;re{" "}
            <span className="gradient-text">Proud Of</span>
          </h1>
          <p className="mt-6 text-lg text-surface-100/50 max-w-2xl mx-auto animate-fade-up delay-200">
            Every project is built with performance as a core pillar. Browse our
            work and see the Lighthouse scores for yourself.
          </p>
        </div>
      </section>

      {/* ── Category Filters ──────────────────────────────────── */}
      <section className="pb-12" id="portfolio-filters">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 animate-fade-up delay-300">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  i === 0
                    ? "bg-primary-500/20 text-primary-400 border border-primary-500/30"
                    : "glass text-surface-100/60 hover:text-white hover:bg-white/10"
                }`}
                id={`filter-${cat.toLowerCase().replace(" ", "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Project Grid ──────────────────────────────────────── */}
      <section className="pb-24" id="portfolio-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <LazySection
                key={project.title}
                className={`delay-${(i + 1) * 100}`}
                id={`portfolio-item-${i}`}
              >
                <article className="glass rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500 hover:-translate-y-2">
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <OptimizedImage
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-surface-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Lighthouse Score Badge */}
                    <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-green-500/90 backdrop-blur-sm flex items-center justify-center">
                      <span className="text-sm font-bold text-white">
                        {project.score}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-primary-400 font-semibold uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white group-hover:text-primary-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-surface-100/50 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 text-surface-100/60 border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </LazySection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
