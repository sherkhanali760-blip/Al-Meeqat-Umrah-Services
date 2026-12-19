import { ArrowDownRight } from 'lucide-react';
import { IMAGES, TRUST_FACTS } from '../data/umrahData';
import { GeometricDivider, ResilientImage } from './GeometricMotif';

export function HeroSection() {
  return (
    <section id="top" className="relative">
      {/* Full-bleed architectural hero canvas */}
      <div className="relative min-h-[82vh] md:min-h-[88vh] flex items-end overflow-hidden bg-[#0B2E27]">
        <ResilientImage
          src={IMAGES.heroHaram}
          alt="Masjid al-Haram courtyard and the Kaaba in Makkah at early dawn"
          loading="eager"
          fallbackLabel="Masjid al-Haram · Makkah"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured contrast scrim for WCAG AA legibility across the frame */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#09231E]/95 via-[#0B2E27]/60 to-[#0B2E27]/45"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-32 pb-16 md:pb-24">
          <div className="max-w-2xl">
            <div className="flex flex-col items-start gap-3 mb-6">
              <p
                lang="ar"
                dir="rtl"
                className="text-lg sm:text-xl text-[#E3C884] tracking-wide font-normal"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <GeometricDivider light />
            </div>

            <h1
              className="font-display text-[#F8F9F7] font-semibold leading-[1.06] tracking-[-0.01em] mb-6"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                textWrap: 'balance',
              }}
            >
              A serene journey to the Sacred House
            </h1>

            <p className="text-base sm:text-lg text-[#E6ECE9] leading-relaxed max-w-xl mb-9">
              Thoughtfully arranged Umrah pilgrimages with Saudi visa handling, calm walks to the
              Haram gates, private transfers between Makkah and Madinah, and scholar-led guidance.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm font-semibold bg-[#C8A255] text-[#0B2E27] rounded-sm hover:bg-[#D6B46C] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2E27]"
              >
                <span>Request Umrah Inquiry</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#packages"
                className="inline-flex items-center min-h-[44px] py-2 text-sm font-medium text-[#F8F9F7] border-b border-[#F8F9F7]/45 hover:border-[#C8A255] hover:text-[#E3C884] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A255] rounded-sm"
              >
                View Umrah packages
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width hairline trust strip below the hero */}
      <div className="bg-[#F8F9F7] border-b border-[#E1E5E2]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {TRUST_FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <span className="font-display text-3xl sm:text-4xl font-semibold text-[#0F3D34] tabular-nums leading-none">
                {fact.value}
              </span>
              <span className="text-sm text-[#55615C]">{fact.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
