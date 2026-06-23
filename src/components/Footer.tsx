'use client';

import Link from 'next/link';

const links = [
  { name: 'Home', href: '/' },
  { name: 'What We Do', href: '/what-we-do' },
  { name: 'Our Team', href: '/our-team' },
  { name: 'Our Work', href: '/our-work' },
  { name: 'Work With Us', href: '/work-with-us' },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-16 px-4 md:px-8 relative z-30 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-900">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="group flex items-center space-x-2">
              <span className="font-anton text-2xl tracking-widest text-off-white group-hover:text-racing-cyan transition-colors duration-300">
                A<span className="text-crimson-red group-hover:text-off-white transition-colors duration-300">/</span>AGENCY
              </span>
            </Link>
            <p className="font-sans text-sm text-off-white/50 max-w-sm leading-relaxed font-light">
              High-performance creative media house specializing in premium motorsports branding, content production, and digital strategy.
            </p>
          </div>

          {/* Nav Links (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-crimson-red">
              NAVIGATION
            </h4>
            <ul className="grid grid-cols-2 gap-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-off-white/60 hover:text-racing-cyan transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-racing-cyan">
              CONNECT
            </h4>
            <div className="flex space-x-4">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-off-white/60 hover:text-[#e1306c] hover:border-[#e1306c]/50 hover:shadow-[0_0_15px_rgba(225,48,108,0.25)] transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-off-white/60 hover:text-[#ff0000] hover:border-[#ff0000]/50 hover:shadow-[0_0_15px_rgba(255,0,0,0.25)] transition-all duration-300"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 11.54a29 29 0 0 0 .46 5.12 2.78 2.78 0 0 0 1.95 1.96C5.12 19 12 19 12 19s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96 29 29 0 0 0 .46-5.12 29 29 0 0 0-.46-5.12z"></path>
                  <polygon points="9.75 15.02 15.5 11.54 9.75 8.07 9.75 15.02"></polygon>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-off-white/60 hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:shadow-[0_0_15px_rgba(0,119,181,0.25)] transition-all duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-off-white/40">
          <div>
            2024 A/Agency Media LLC.
          </div>
          
          {/* Developer Watermark */}
          <div className="tracking-wide">
            website developerd by{' '}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-off-white/60 hover:text-racing-cyan hover:underline transition-all duration-300 font-bold"
            >
              KritCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
