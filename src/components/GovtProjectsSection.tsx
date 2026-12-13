import { useMemo, useState } from 'react';
import { ExternalLink, Landmark, Layers } from 'lucide-react';
import { GovtProject } from '../data/amaravatiData';

interface GovtProjectsSectionProps {
  projects: GovtProject[];
}

const SECTORS = [
  'All',
  'Multilateral Funding',
  'Governance',
  'Deep-Tech & Education',
  'Healthcare',
  'Trunk & Mobility',
  'Housing',
] as const;

export function GovtProjectsSection({ projects }: GovtProjectsSectionProps) {
  const [selectedSector, setSelectedSector] = useState<(typeof SECTORS)[number]>('All');

  const visibleProjects = useMemo(() => {
    if (selectedSector === 'All') return projects;
    return projects.filter((p) => p.sector === selectedSector);
  }, [projects, selectedSector]);

  return (
    <section id="govt-projects" className="border-b border-[#1E314D] bg-[#0E1A2B] py-16 text-[#FBF8F3] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9A74A]">
              What’s Happening in Amaravati by Govt.
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              APCRDA &amp; State Capital Projects Tracker
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Active governance complexes, multilateral funding pipelines, deep-tech hubs, medical
              &amp; university campuses, and trunk road networks transforming the capital region.
            </p>
          </div>

          <a
            href="https://works.apcrda.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#D9A74A] px-4 py-2.5 text-xs font-bold text-[#0E1A2B] transition hover:bg-[#E7BA64]"
          >
            <Landmark className="h-4 w-4" />
            Live APCRDA Works Dashboard
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Highlight Banner Metrics */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-[#94A3B8]">World Bank + ADB (AISCCDP)</div>
            <div className="font-display mt-1 text-2xl font-bold text-[#E9C478]">₹15,000 Cr</div>
            <div className="mt-1 text-xs text-[#CBD5E1]">~$1.6B climate &amp; trunk package</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-[#94A3B8]">HUDCO Phase-1 Loan</div>
            <div className="font-display mt-1 text-2xl font-bold text-[#E9C478]">₹11,000 Cr</div>
            <div className="mt-1 text-xs text-[#CBD5E1]">Part of ₹26,000 Cr Phase-1 buildout</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-[#94A3B8]">Quantum Valley Twin Towers</div>
            <div className="font-display mt-1 text-2xl font-bold text-[#E9C478]">₹1,000+ Cr</div>
            <div className="mt-1 text-xs text-[#CBD5E1]">IBM, TCS, L&amp;T &amp; SRM-AP hub</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs font-medium text-[#94A3B8]">AIIMS Mangalagiri</div>
            <div className="font-display mt-1 text-2xl font-bold text-[#E9C478]">~970 Beds</div>
            <div className="mt-1 text-xs text-[#CBD5E1]">Operational tertiary care &amp; burns wing</div>
          </div>
        </div>

        {/* Sector Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SECTORS.map((sector) => (
            <button
              key={sector}
              type="button"
              onClick={() => setSelectedSector(sector)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedSector === sector
                  ? 'bg-[#D9A74A] text-[#0E1A2B]'
                  : 'border border-white/15 bg-white/5 text-[#E2E8F0] hover:border-[#D9A74A]/60'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#142339] p-6 transition hover:border-[#D9A74A]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9A74A]/15 px-2.5 py-1 text-[11px] font-semibold text-[#E9C478]">
                    <Layers className="h-3 w-3" />
                    {item.sector}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold leading-snug text-white">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-[#94A3B8]">{item.agency}</p>

                <div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                    Scale / Outlay
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-[#F8FAFC]">
                    {item.scaleOrBudget}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium text-emerald-300">
                    {item.status}
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">{item.summary}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#D9A74A] hover:text-[#0E1A2B]"
                >
                  {item.officialLabel}
                  <ExternalLink className="h-3 w-3" />
                </a>
                {item.secondaryUrl && item.secondaryLabel && (
                  <a
                    href={item.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-[#CBD5E1] transition hover:border-[#D9A74A]/60 hover:text-white"
                  >
                    {item.secondaryLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
