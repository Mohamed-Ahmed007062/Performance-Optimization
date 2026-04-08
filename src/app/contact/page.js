import LazySection from "@/components/LazySection";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with NexaFlow for your next high-performance web project. Free consultation and performance audit available.",
};

const contactInfo = [
  {
    icon: "📍",
    title: "Visit Us",
    detail: "123 Performance Ave, Speed City, CA 90210",
  },
  {
    icon: "📧",
    title: "Email Us",
    detail: "hello@nexaflow.dev",
  },
  {
    icon: "📱",
    title: "Call Us",
    detail: "+1 (555) 123-4567",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* ── Header ────────────────────────────────────────────── */}
      <section className="pt-32 pb-16" id="contact-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-accent-500/10 text-accent-400 border border-accent-500/20 mb-6 animate-fade-up">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold animate-fade-up delay-100">
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Amazing</span>
          </h1>
          <p className="mt-6 text-lg text-surface-100/50 max-w-2xl mx-auto animate-fade-up delay-200">
            Ready to optimize your web presence? We offer free performance audits
            and consultations to help you get started.
          </p>
        </div>
      </section>

      {/* ── Contact Grid ──────────────────────────────────────── */}
      <section className="pb-24" id="contact-form-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form */}
            <LazySection className="lg:col-span-3" id="contact-form-wrapper">
              <div className="glass rounded-2xl p-8 md:p-10">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Send us a message
                </h2>
                <form className="space-y-6" id="contact-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-surface-100/70 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-surface-100/30 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-surface-100/70 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-surface-100/30 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-surface-100/70 mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="audit" className="bg-surface-900">
                        Performance Audit
                      </option>
                      <option value="project" className="bg-surface-900">
                        New Project
                      </option>
                      <option value="consulting" className="bg-surface-900">
                        Consulting
                      </option>
                      <option value="other" className="bg-surface-900">
                        Other
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-surface-100/70 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-surface-100/30 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl hover:from-primary-500 hover:to-primary-400 transition-all duration-300 shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5"
                    id="contact-submit"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </LazySection>

            {/* Contact Info */}
            <LazySection
              className="lg:col-span-2 space-y-6"
              animation="animate-slide-in-right"
              id="contact-info"
            >
              {contactInfo.map((info, i) => (
                <div
                  key={info.title}
                  className="glass-card flex items-start gap-4"
                  id={`contact-info-${i}`}
                >
                  <div className="text-3xl">{info.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {info.title}
                    </h3>
                    <p className="text-sm text-surface-100/50 mt-1">
                      {info.detail}
                    </p>
                  </div>
                </div>
              ))}

              {/* Availability Badge */}
              <div className="glass-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-semibold text-green-400">
                    Currently Available
                  </span>
                </div>
                <p className="text-sm text-surface-100/50">
                  We typically respond within 24 hours. For urgent projects, call
                  us directly.
                </p>
              </div>
            </LazySection>
          </div>
        </div>
      </section>
    </>
  );
}
