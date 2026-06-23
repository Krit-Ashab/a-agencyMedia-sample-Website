'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const links = [
  { name: 'Home', href: '/' },
  { name: 'What We Do', href: '/what-we-do' },
  { name: 'Our Team', href: '/our-team' },
  { name: 'Our Work', href: '/our-work' },
  { name: 'Work With Us', href: '/work-with-us' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-carbon-black/80 backdrop-blur-md border-b border-neutral-800/80 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center space-x-2">
          <span className="font-anton text-2xl md:text-3xl tracking-widest text-off-white group-hover:text-racing-cyan transition-colors duration-300">
            A<span className="text-crimson-red group-hover:text-off-white transition-colors duration-300">/</span>AGENCY
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-sans text-sm uppercase tracking-widest font-bold transition-colors duration-300 py-2 ${
                  isActive
                    ? 'text-racing-cyan'
                    : 'text-off-white/70 hover:text-off-white'
                }`}
              >
                {link.name}
                {/* Active Indicator Underline */}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-crimson-red to-racing-cyan rounded-full" />
                )}
                {/* Hover Underline Animation */}
                {!isActive && (
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-racing-cyan transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Link
            href="/work-with-us"
            className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-anton text-sm tracking-wider uppercase text-off-white border border-neutral-800 rounded bg-neutral-950 transition-all duration-300 hover:border-racing-cyan/50 hover:shadow-[0_0_15px_rgba(35,189,194,0.25)] group"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-crimson-red to-racing-cyan opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            Join The Race
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-off-white/80 hover:text-off-white p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-full sm:w-80 bg-neutral-950 border-l border-neutral-900 z-50 p-8 flex flex-col justify-between transform transition-transform duration-500 ease-out md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col space-y-8">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between border-b border-neutral-900 pb-6">
            <span className="font-anton text-2xl tracking-widest text-off-white">
              A<span className="text-crimson-red">/</span>AGENCY
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-off-white/70 hover:text-off-white p-2"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col space-y-6">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-anton text-xl tracking-wider uppercase transition-colors duration-300 ${
                    isActive ? 'text-racing-cyan' : 'text-off-white/70 hover:text-off-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Menu Footer */}
        <div className="border-t border-neutral-900 pt-6">
          <Link
            href="/work-with-us"
            onClick={() => setIsOpen(false)}
            className="w-full text-center block px-6 py-3 font-anton text-sm tracking-wider uppercase text-off-white bg-gradient-to-r from-crimson-red to-racing-cyan rounded shadow-[0_4px_15px_rgba(220,38,38,0.3)] hover:shadow-[0_4px_20px_rgba(35,189,194,0.4)] transition-all duration-300"
          >
            Work With Us
          </Link>
        </div>
      </div>
      
      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}
    </nav>
  );
}
