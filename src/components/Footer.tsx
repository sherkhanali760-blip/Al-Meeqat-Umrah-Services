import { EightPointStar } from './GeometricMotif';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2E27] text-[#DCE5E1]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C8A255]/20">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-3xl font-semibold text-[#F8F9F7] tracking-tight"
            >
              Al-Meeqat
            </a>
            <p className="mt-3 text-sm text-[#C7D3CE] leading-relaxed max-w-sm">
              Licensed Umrah pilgrimage coordination dedicated to calm hospitality, clear
              guidance, and dignified stays across Makkah and Madinah.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#F8F9F7] font-sans mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#C7D3CE]">
              <li>
                <a href="#services" className="hover:text-[#E3C884] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#E3C884] transition-colors">
                  Packages
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-[#E3C884] transition-colors">
                  Journey
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#E3C884] transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#inquiry" className="hover:text-[#E3C884] transition-colors">
                  Inquiry Form
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#F8F9F7] font-sans mb-3">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-[#C7D3CE]">
              <li>
                <a
                  href="mailto:care@almeeqat.travel"
                  className="hover:text-[#E3C884] transition-colors"
                >
                  care@almeeqat.travel
                </a>
              </li>
              <li>
                <a
                  href="tel:+966125550194"
                  className="tabular-nums hover:text-[#E3C884] transition-colors"
                >
                  +966 12 555 0194
                </a>
              </li>
              <li>Makkah &amp; London Pilgrimage Desks</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B8B2]">
          <p className="tabular-nums">© {year} Al-Meeqat Umrah Services. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <EightPointStar className="w-3.5 h-3.5 text-[#C8A255]" />
            <span>Makkah al-Mukarramah · Al-Madinah al-Munawwarah</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
