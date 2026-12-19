import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PACKAGES, type UmrahPackage } from '../data/umrahData';
import { EightPointStar } from './GeometricMotif';

type PackageFilter = 'All' | UmrahPackage['category'];

const FILTER_OPTIONS: { value: PackageFilter; label: string }[] = [
  { value: 'All', label: 'All Packages' },
  { value: 'Classic', label: 'Classic' },
  { value: 'Family', label: 'Family' },
  { value: 'Ramadan & Luxury', label: 'Ramadan & Luxury' },
];

interface PackagesSectionProps {
  onSelectPackage: (pkg: UmrahPackage) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PackageFilter>('All');

  const filteredPackages =
    activeFilter === 'All'
      ? PACKAGES
      : PACKAGES.filter((pkg) => pkg.category === activeFilter);

  return (
    <section
      id="packages"
      className="py-20 md:py-28 bg-[#F0F3F0] border-y border-[#E1E5E2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#946D24] mb-3">
              <EightPointStar className="w-3.5 h-3.5" />
              <span>Curated Itineraries</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-[#141E1B] leading-[1.12] tracking-[-0.01em]"
              style={{ textWrap: 'balance' }}
            >
              Thoughtfully paced Umrah arrangements
            </h2>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter Umrah packages"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E4E9E5] rounded-sm self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(option.value)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D34] ${
                    isActive
                      ? 'bg-white text-[#0F3D34] shadow-sm'
                      : 'text-[#4B5752] hover:text-[#141E1B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            filteredPackages.length === 1
              ? 'lg:grid-cols-1 max-w-2xl'
              : filteredPackages.length === 2
              ? 'md:grid-cols-2'
              : 'lg:grid-cols-3'
          }`}
        >
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-white border border-[#E1E5E2] rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div>
                {/* Unboxed metadata with middot separator */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#55615C] mb-3 tabular-nums">
                  <span>{pkg.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pkg.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pkg.walkDistance}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#141E1B] leading-snug mb-3">
                  {pkg.title}
                </h3>

                <p className="text-sm sm:text-base text-[#55615C] leading-relaxed mb-6">
                  {pkg.summary}
                </p>

                <div className="py-4 border-y border-[#E1E5E2] grid grid-cols-2 gap-4 text-sm mb-6">
                  <div>
                    <span className="block text-xs text-[#55615C] mb-0.5">Makkah</span>
                    <span className="font-medium text-[#141E1B]">{pkg.makkahHotel}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#55615C] mb-0.5">Madinah</span>
                    <span className="font-medium text-[#141E1B]">{pkg.madinahHotel}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-[#394440]">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#0F3D34] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#E1E5E2] flex items-end justify-between gap-4">
                <div>
                  <span className="block text-xs text-[#55615C]">Starting from</span>
                  <span className="font-display text-3xl font-semibold text-[#0F3D34] tabular-nums leading-none">
                    {pkg.priceFrom}
                  </span>
                  <span className="text-xs text-[#55615C] ml-1.5">per pilgrim</span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-medium bg-[#0F3D34] text-[#F8F9F7] rounded-sm hover:bg-[#1A5448] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D34] focus-visible:ring-offset-2"
                >
                  <span>Inquire</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-[#55615C]">
          Need custom departure dates, private family suites, or visa-only support? Send us a
          note in the inquiry form below and our team will prepare a tailored itinerary.
        </p>
      </div>
    </section>
  );
}
