import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  MapPin,
  Pause,
  Play,
  Presentation,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PropertyCategory, RealEstateProject } from '../data/amaravatiData';

interface RealEstateSectionProps {
  projects: RealEstateProject[];
}

const CATEGORIES: PropertyCategory[] = ['All', 'Plots', 'Apartments', 'Villas', 'Govt / LPS'];

export function RealEstateSection({ projects }: RealEstateSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'slides' | 'grid'>('slides');
  const [slideIndex, setSlideIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.developer.toLowerCase().includes(q) ||
        p.corridor.toLowerCase().includes(q) ||
        p.reraId.toLowerCase().includes(q) ||
        p.configurations.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [projects, selectedCategory, searchQuery]);

  // Keep slideIndex valid when filter changes
  useEffect(() => {
    setSlideIndex(0);
  }, [selectedCategory, searchQuery]);

  // Optional auto-play for slide presentation mode
  useEffect(() => {
    if (!autoPlay || viewMode !== 'slides' || filteredProjects.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoPlay, viewMode, filteredProjects.length]);

  const activeProject = filteredProjects[slideIndex] ?? null;

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setSlideIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setSlideIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  return (
    <section id="real-estate" className="border-b border-[#E7DEC9] bg-[#FBF8F3] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B44C32]">
              Crawled Capital Region Inventory
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#0E1A2B] sm:text-4xl">
              Amaravati Real Estate Projects Explorer
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565] sm:text-base">
              Browse AP-RERA registered and APCRDA-approved plots, apartments, gated villas, and
              Land Pooling (LPS) layouts across Thullur, Mangalagiri, Tadepalle, Kaza, and
              Tadikonda. Switch between interactive presentation slides or full card grid.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-[#DED4BF] bg-white p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('slides')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                viewMode === 'slides'
                  ? 'bg-[#0E1A2B] text-[#FBF8F3]'
                  : 'text-[#4B5565] hover:bg-[#F3ECE0]'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              Slide Deck
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-[#0E1A2B] text-[#FBF8F3]'
                  : 'text-[#4B5565] hover:bg-[#F3ECE0]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              All Cards ({filteredProjects.length})
            </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#C6922C] text-white shadow-sm'
                      : 'border border-[#DED4BF] bg-white text-[#334155] hover:border-[#C6922C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              id="real-estate-search"
              name="real-estate-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search project, RERA ID, mandal..."
              className="w-full rounded-xl border border-[#DED4BF] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0E1A2B] placeholder-[#94A3B8] shadow-sm focus:border-[#C6922C] focus:outline-none"
            />
          </div>
        </div>

        {/* Content: Slide Deck or Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#D6C9AE] bg-white p-10 text-center">
            <p className="text-sm font-medium text-[#4B5565]">
              No real estate projects matched your filter. Try clearing the search or selecting “All”.
            </p>
          </div>
        ) : viewMode === 'slides' && activeProject ? (
          <div className="mt-8">
            <div className="overflow-hidden rounded-3xl border border-[#DED4BF] bg-white shadow-xl shadow-[#0E1A2B]/5">
              {/* Top slide control bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE7D6] bg-[#101E33] px-5 py-3.5 text-[#FBF8F3] sm:px-8">
                <div className="flex items-center gap-3">
                  <span className="font-mono-code rounded-md bg-[#D9A74A]/20 px-2.5 py-1 text-xs font-semibold text-[#E9C478]">
                    SLIDE {String(slideIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredProjects.length).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-medium text-[#CBD5E1]">
                    {activeProject.mandal} Mandal • {activeProject.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoPlay((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/10"
                  >
                    {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    {autoPlay ? 'Pause' : 'Auto-Play'}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project slide"
                    className="rounded-lg border border-white/15 bg-white/5 p-2 text-white transition hover:border-[#D9A74A] hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project slide"
                    className="rounded-lg border border-white/15 bg-white/5 p-2 text-white transition hover:border-[#D9A74A] hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Active Slide Body */}
              <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-600/20">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {activeProject.approvalBody}
                    </span>
                    <span className="font-mono-code rounded-full bg-[#F6F1E6] px-3 py-1 text-xs font-medium text-[#7C5917]">
                      {activeProject.reraId}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-bold text-[#0E1A2B] sm:text-4xl">
                      {activeProject.name}
                    </h3>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#4B5565]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#0E1A2B]">
                        <Building2 className="h-4 w-4 text-[#C6922C]" />
                        {activeProject.developer}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#B44C32]" />
                        {activeProject.corridor}
                      </span>
                    </p>
                  </div>

                  <div className="grid gap-3 rounded-2xl border border-[#EFE7D6] bg-[#FBF8F3] p-4 sm:grid-cols-2">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Configurations
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#0E1A2B]">
                        {activeProject.configurations}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                        Market Tier / Status
                      </div>
                      <div className="mt-1 text-sm font-semibold text-[#0E1A2B]">
                        {activeProject.priceIndication}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {activeProject.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Slide Right Side: Action & Verification Panel */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E5DCC9] bg-gradient-to-br from-[#0E1A2B] to-[#192C47] p-6 text-[#FBF8F3] lg:col-span-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D9A74A]">
                      Status &amp; Due Diligence
                    </span>
                    <div className="mt-2 text-xl font-bold text-white">{activeProject.status}</div>
                    <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">
                      Before committing to any plot, villa, or apartment in the Amaravati region,
                      verify the project registration on AP RERA, layout permission on APCRDA, and
                      Encumbrance Certificate (EC) on IGRS AP.
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    <a
                      href={activeProject.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl bg-[#D9A74A] px-4 py-3 text-sm font-semibold text-[#0E1A2B] transition hover:bg-[#E7BA64]"
                    >
                      <span>Verify Official RERA / CRDA</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <a
                      href={activeProject.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-between rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:border-[#D9A74A]/60 hover:bg-white/10"
                    >
                      <span>Open {activeProject.sourceLabel}</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Slide Thumbnail Strip */}
              <div className="flex gap-2 overflow-x-auto border-t border-[#EFE7D6] bg-[#F8F3E9] px-5 py-3.5 sm:px-8">
                {filteredProjects.map((proj, idx) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-left text-xs font-medium transition ${
                      idx === slideIndex
                        ? 'bg-[#0E1A2B] text-[#E9C478] shadow-sm'
                        : 'bg-white text-[#475569] ring-1 ring-[#DED4BF] hover:ring-[#C6922C]'
                    }`}
                  >
                    <span className="font-mono-code mr-1.5 opacity-70">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {proj.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DED4BF] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#C6922C] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F6F1E6] px-2.5 py-1 text-[11px] font-semibold text-[#7C5917]">
                      {proj.category}
                    </span>
                    <span className="font-mono-code text-[11px] font-medium text-emerald-700">
                      {proj.reraId}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#0E1A2B]">{proj.name}</h3>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">
                    {proj.developer} • {proj.corridor}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#334155]">{proj.configurations}</p>
                  <ul className="mt-3 space-y-1.5">
                    {proj.highlights.slice(0, 2).map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-[#475569]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#F1EAE0] pt-3.5">
                  <a
                    href={proj.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0E1A2B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1B2F4D]"
                  >
                    Verify RERA/CRDA
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={proj.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#DED4BF] px-3 py-2 text-xs font-semibold text-[#0E1A2B] hover:border-[#C6922C]"
                  >
                    Source
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
