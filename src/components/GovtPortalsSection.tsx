import { useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, FileCheck2, Globe, Search } from 'lucide-react';
import { GovtPortal } from '../data/amaravatiData';

interface CrawlPortalStatus {
  id: string;
  status?: number | null;
  reachable?: boolean;
  title?: string;
}

interface GovtPortalsSectionProps {
  portals: GovtPortal[];
  crawlStatusMap: Record<string, CrawlPortalStatus>;
}

const PORTAL_CATEGORIES = [
  'All',
  'Planning & RERA',
  'Land & Revenue',
  'Business & Environment',
  'Citizen & Tenders',
  'Utilities & Urban',
] as const;

export function GovtPortalsSection({ portals, crawlStatusMap }: GovtPortalsSectionProps) {
  const [selectedCat, setSelectedCat] = useState<(typeof PORTAL_CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filteredPortals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portals.filter((portal) => {
      const catMatch = selectedCat === 'All' || portal.category === selectedCat;
      const textMatch =
        !q ||
        portal.name.toLowerCase().includes(q) ||
        portal.department.toLowerCase().includes(q) ||
        portal.url.toLowerCase().includes(q) ||
        portal.approvalsHandled.some((a) => a.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [portals, selectedCat, query]);

  return (
    <section id="approvals" className="border-b border-[#E7DEC9] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B44C32]">
              Complete Andhra Pradesh Approvals Directory
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#0E1A2B] sm:text-4xl">
              Official AP Government Websites &amp; Clearances
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565] sm:text-base">
              Direct links to every Andhra Pradesh government portal required for land verification,
              building permissions, RERA checks, industrial clearances, fire/pollution NOCs, and
              citizen certificates.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              id="govt-portals-search"
              name="govt-portals-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search RERA, EC, Fire NOC, NALA..."
              className="w-full rounded-xl border border-[#DED4BF] bg-[#FBF8F3] py-2.5 pl-10 pr-4 text-sm text-[#0E1A2B] placeholder-[#94A3B8] focus:border-[#C6922C] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {PORTAL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCat === cat
                  ? 'bg-[#0E1A2B] text-[#E9C478]'
                  : 'border border-[#DED4BF] bg-[#FBF8F3] text-[#334155] hover:border-[#C6922C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portal Directory Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPortals.map((portal) => {
            const crawlInfo = portal.crawlId ? crawlStatusMap[portal.crawlId] : undefined;
            const isOnline = crawlInfo?.status === 200;

            return (
              <article
                key={portal.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FBF8F3] p-5 transition hover:border-[#C6922C] hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#EAE2D3] px-2.5 py-1 text-[11px] font-semibold text-[#4B3914]">
                      {portal.category}
                    </span>
                    {isOnline && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        HTTP 200 Live
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-bold text-[#0E1A2B]">{portal.name}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[#64748B]">{portal.department}</p>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                    {portal.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {portal.approvalsHandled.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#E2D8C5] bg-white px-2 py-0.5 text-[11px] font-medium text-[#334155]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-[#E8E0D1] pt-3.5">
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#0E1A2B] px-3.5 py-2.5 text-xs font-semibold text-[#FBF8F3] transition hover:bg-[#1E3352]"
                  >
                    <span className="font-mono-code truncate pr-2 flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#D9A74A]" />
                      {portal.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#D9A74A]" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quick Approval Sequence Playbook */}
        <div className="mt-12 rounded-2xl border border-[#DED4BF] bg-gradient-to-r from-[#F8F3E8] to-[#F2E9D6] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#7C5917]">
            <FileCheck2 className="h-4 w-4" />
            <span>Quick Due-Diligence Checklist Before Buying or Building in Amaravati</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white/85 p-4 ring-1 ring-[#DED4BF]">
              <div className="font-mono-code text-xs font-bold text-[#B44C32]">01. OWNERSHIP</div>
              <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                Verify survey numbers, Adangal/1B on <strong>Meebhoomi</strong> and Encumbrance
                Certificate (EC) on <strong>IGRS AP</strong>.
              </p>
            </div>
            <div className="rounded-xl bg-white/85 p-4 ring-1 ring-[#DED4BF]">
              <div className="font-mono-code text-xs font-bold text-[#B44C32]">02. RERA &amp; CRDA</div>
              <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                Cross-check project RERA ID on <strong>AP RERA</strong> and capital zoning / LPS
                allotment status on <strong>APCRDA</strong>.
              </p>
            </div>
            <div className="rounded-xl bg-white/85 p-4 ring-1 ring-[#DED4BF]">
              <div className="font-mono-code text-xs font-bold text-[#B44C32]">03. BUILDING PLAN</div>
              <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                Apply or verify building permit, layout sanction &amp; occupancy certificate via{' '}
                <strong>APDPMS (CivitPERMIT)</strong>.
              </p>
            </div>
            <div className="rounded-xl bg-white/85 p-4 ring-1 ring-[#DED4BF]">
              <div className="font-mono-code text-xs font-bold text-[#B44C32]">04. COMMERCIAL NOC</div>
              <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                For commercial/industrial projects, route approvals via{' '}
                <strong>Single Desk</strong>, <strong>APPCB</strong>, and{' '}
                <strong>AP Fire Services</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
