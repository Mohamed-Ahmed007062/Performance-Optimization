import OptimizedImage from "@/components/OptimizedImage";
import LazySection from "@/components/LazySection";

export const metadata = {
  title: "About Us",
  description:
    "Learn about NexaFlow, a performance-first digital agency. Our mission is to build the fastest, most beautiful web experiences on the planet.",
};

const team = [
  { name: "Sarah Chen", role: "Founder & CEO", initial: "SC" },
  { name: "Marcus Rivera", role: "Lead Developer", initial: "MR" },
  { name: "Aisha Patel", role: "Design Director", initial: "AP" },
  { name: "James Wu", role: "Performance Engineer", initial: "JW" },
];

const values = [
  {
    icon: "🚀",
    title: "Performance First",
    description:
      "We believe every millisecond matters. Our code is optimized from the first line to the last.",
  },
  {
    icon: "🎯",
    title: "User-Centric",
    description:
      "Everything we build centers around the end user experience. Beautiful, fast, and accessible.",
  },
  {
    icon: "🔬",
    title: "Data-Driven",
    description:
      "We measure everything. Lighthouse scores, Core Web Vitals, and real-user metrics guide our decisions.",
  },
  {
    icon: "🌱",
    title: "Sustainable Web",
    description:
      "Efficient code means less energy consumed. We build for both performance and environmental responsibility.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 overflow-hidden" id="about-hero">
        <div className="absolute inset-0 z-0">
          <OptimizedImage
            src="/images/about-banner.png"
            alt="Creative workspace"
            fill
            priority
            quality={80}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-950/90 via-surface-950/70 to-surface-950" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-primary-500/10 text-primary-400 border border-primary-500/20 mb-6 animate-fade-up">
            About NexaFlow
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold animate-fade-up delay-100">
            We Build the{" "}
            <span className="gradient-text">Fastest Web</span>
          </h1>
          <p className="mt-6 text-lg text-surface-100/50 max-w-2xl mx-auto leading-relaxed animate-fade-up delay-200">
            Founded on the principle that web performance is not optional, we
            combine cutting-edge technology with stunning design to create
            experiences that load instantly and delight users.
          </p>
        </div>
      </section>

      {/* ── Our Story ─────────────────────────────────────────── */}
      <section className="py-24" id="our-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <LazySection id="story-image">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <OptimizedImage
                  src="/images/team.png"
                  alt="NexaFlow team collaborating"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/20 to-transparent" />
              </div>
            </LazySection>

            <LazySection id="story-content" animation="animate-slide-in-right">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-500/10 text-accent-400 border border-accent-500/20 mb-4">
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Born from a passion for{" "}
                <span className="gradient-text">speed</span>
              </h2>
              <p className="mt-6 text-surface-100/60 leading-relaxed">
                NexaFlow was founded by engineers and designers who were tired of
                slow, bloated websites. We set out to prove that you can have
                stunning visual design without sacrificing performance.
              </p>
              <p className="mt-4 text-surface-100/60 leading-relaxed">
                Today, we help businesses of all sizes achieve perfect
                Lighthouse scores while maintaining the rich, interactive
                experiences their users expect. Every image is optimized, every
                script is deferred, and every byte is accounted for.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { value: "50+", label: "Projects" },
                  { value: "99+", label: "Avg. Score" },
                  { value: "3x", label: "Faster" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-sm text-surface-100/40 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </LazySection>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────── */}
      <section className="py-24 bg-surface-900/30" id="values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LazySection className="text-center mb-16" id="values-header">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="mt-4 text-surface-100/50 text-lg max-w-xl mx-auto">
              Principles that guide everything we build.
            </p>
          </LazySection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <LazySection
                key={value.title}
                className={`glass-card text-center delay-${(i + 1) * 100}`}
                id={`value-${i}`}
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-lg font-semibold text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-surface-100/50 leading-relaxed">
                  {value.description}
                </p>
              </LazySection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────── */}
      <section className="py-24" id="team">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LazySection className="text-center mb-16" id="team-header">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Meet the <span className="gradient-text">Team</span>
            </h2>
          </LazySection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <LazySection
                key={member.name}
                className={`delay-${(i + 1) * 100}`}
                id={`team-member-${i}`}
              >
                <div className="glass-card text-center group">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-2xl font-bold text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                    {member.initial}
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary-400 mt-1">
                    {member.role}
                  </p>
                </div>
              </LazySection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
