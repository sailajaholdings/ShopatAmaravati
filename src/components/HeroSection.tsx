import { ArrowDownRight, Building2, Compass, Landmark, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  realEstateCount: number;
  govtProjectsCount: number;
  portalsCount: number;
  touristCount: number;
}

export function HeroSection({
  realEstateCount,
  govtProjectsCount,
  portalsCount,
  touristCount,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#0E1A2B] via-[#13233A] to-[#1A2F4B] text-[#FBF8F3]"
    >
      {/* Subtle architectural radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(217,167,74,0.16),transparent_55%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left column: Editorial headline & quick navigation */}
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9A74A]/40 bg-[#D9A74A]/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E9C478]">
            <span>Purna Kumbha &amp; Dhamma Chakka • Amaravati, AP</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Amaravati’s Capital, Real Estate &amp; Heritage Portal
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#D8D3C8] sm:text-lg">
            Explore AP-RERA &amp; APCRDA real estate projects around Amaravati, track active
            government infrastructure works, access every official Andhra Pradesh approval portal,
            and discover AP tourism, sacred history, and state festivals.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#real-estate"
              className="inline-flex items-center gap-2 rounded-xl bg-[#D9A74A] px-5 py-3 text-sm font-semibold text-[#0E1A2B] shadow-lg shadow-[#D9A74A]/20 transition hover:bg-[#E7BA64]"
            >
              <Building2 className="h-4 w-4" />
              Browse Real Estate Slides
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href="#approvals"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#D9A74A]/60 hover:bg-white/10"
            >
              <ShieldCheck className="h-4 w-4 text-[#D9A74A]" />
              AP Govt Approvals Directory
            </a>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            <a
              href="#real-estate"
              className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#D9A74A]/40"
            >
              <div className="font-display text-2xl font-bold text-[#E9C478]">{realEstateCount}+</div>
              <div className="text-xs text-[#C7C2B8]">Real Estate Projects</div>
            </a>
            <a
              href="#govt-projects"
              className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#D9A74A]/40"
            >
              <div className="font-display text-2xl font-bold text-[#E9C478]">{govtProjectsCount}</div>
              <div className="text-xs text-[#C7C2B8]">Capital Mega Works</div>
            </a>
            <a
              href="#approvals"
              className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#D9A74A]/40"
            >
              <div className="font-display text-2xl font-bold text-[#E9C478]">{portalsCount}</div>
              <div className="text-xs text-[#C7C2B8]">AP Approval Portals</div>
            </a>
            <a
              href="#tourism-history"
              className="rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-[#D9A74A]/40"
            >
              <div className="font-display text-2xl font-bold text-[#E9C478]">{touristCount}</div>
              <div className="text-xs text-[#C7C2B8]">AP Heritage Sites</div>
            </a>
          </div>
        </div>

        {/* Right column: Sacred & Official Amaravati Emblem Main Image */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#D9A74A]/40 bg-[#0A1422] shadow-2xl shadow-black/50">
            <img
              src="/images/amaravati-emblem.jpg"
              alt="Sacred Purna Kumbha inside the Dhamma Chakka inspired by the ancient Amaravati Mahachaitya Stupa — Official Symbol of Amaravati & Andhra Pradesh"
              className="aspect-video w-full object-cover"
            />
            <div className="border-t border-[#D9A74A]/25 bg-[#0B1524]/95 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A74A]">
                  <Landmark className="h-3.5 w-3.5" />
                  <span>Sacred &amp; Official Symbol of Amaravati</span>
                </div>
                <a
                  href="https://en.wikipedia.org/wiki/Emblem_of_Andhra_Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#E5DFD3] underline decoration-[#D9A74A]/50 underline-offset-4 hover:text-[#D9A74A]"
                >
                  <Compass className="h-3 w-3" />
                  Emblem History
                </a>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C7C2B8] sm:text-sm">
                Inspired by the 3rd-century BCE <strong className="text-white">Amaravati Stupa (Mahachaitya)</strong>,
                the <strong className="text-white">Purna Ghataka</strong> (vase of plenty) nested within the{' '}
                <strong className="text-white">Dhamma Chakka</strong> symbolizes prosperity, righteousness, and
                Amaravati’s living continuity into Andhra Pradesh’s official State Emblem.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
