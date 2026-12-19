import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Packages' },
  { href: '#journey', label: 'Journey' },
  { href: '#testimonials', label: 'Testimonials' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 border-b ${
        scrolled || mobileOpen
          ? 'bg-[#F8F9F7]/95 backdrop-blur-md border-[#E1E5E2] text-[#141E1B]'
          : 'bg-[#0B2E27]/35 backdrop-blur-sm border-white/10 text-[#F8F9F7]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A255] rounded-sm"
        >
          Al-Meeqat
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A255] rounded-sm ${
                scrolled
                  ? 'text-[#3F4A46] hover:text-[#0F3D34] hover:border-[#0F3D34]'
                  : 'text-[#F8F9F7]/90 hover:text-white hover:border-[#C8A255]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#inquiry"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A255] focus-visible:ring-offset-2 ${
              scrolled
                ? 'bg-[#0F3D34] text-[#F8F9F7] hover:bg-[#1A5448]'
                : 'bg-[#C8A255] text-[#0B2E27] hover:bg-[#D6B46C]'
            }`}
          >
            Inquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A255] ${
              scrolled || mobileOpen
                ? 'text-[#141E1B] hover:bg-[#E1E5E2]/60'
                : 'text-[#F8F9F7] hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F8F9F7] border-t border-[#E1E5E2] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="py-3 px-2 text-base font-medium text-[#141E1B] border-b border-[#E1E5E2]/70 last:border-b-0 hover:text-[#0F3D34] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#inquiry"
            onClick={handleLinkClick}
            className="mt-3 w-full inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-medium bg-[#0F3D34] text-[#F8F9F7] rounded-sm hover:bg-[#1A5448] transition-colors"
          >
            Inquire Now
          </a>
        </nav>
      )}
    </header>
  );
}
