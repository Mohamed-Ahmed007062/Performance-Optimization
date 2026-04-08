import Link from "next/link";

const footerLinks = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
  ],
  Services: [
    { label: "Web Design", href: "#" },
    { label: "Development", href: "#" },
    { label: "SEO Optimization", href: "#" },
    { label: "Performance Audit", href: "#" },
  ],
  Support: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="bg-surface-900/50 border-t border-white/5 mt-auto"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-2xl font-bold gradient-text">
              NexaFlow
            </Link>
            <p className="mt-4 text-surface-100/50 text-sm leading-relaxed">
              Performance-first digital agency crafting blazing-fast,
              beautifully designed web experiences.
            </p>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {["Twitter", "GitHub", "LinkedIn"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 hover:bg-primary-500/20 border border-white/10 hover:border-primary-500/30 flex items-center justify-center text-surface-100/50 hover:text-primary-400 transition-all duration-200"
                  aria-label={`Follow us on ${social}`}
                >
                  <span className="text-xs font-bold">
                    {social.charAt(0)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-surface-100/50 hover:text-primary-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-surface-100/30">
            © {new Date().getFullYear()} NexaFlow. All rights reserved.
          </p>
          <p className="text-xs text-surface-100/30">
            Built with Next.js · Optimized for Performance
          </p>
        </div>
      </div>
    </footer>
  );
}
