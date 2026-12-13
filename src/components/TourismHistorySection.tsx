import { useMemo, useState } from 'react';
import { BookOpen, Compass, ExternalLink, History, MapPin } from 'lucide-react';
import { HERITAGE_TIMELINE, TouristPlace } from '../data/amaravatiData';

interface WikiMeta {
  title?: string;
  extract?: string;
  thumbnail?: string;
  url?: string;
}

interface TourismHistorySectionProps {
  places: TouristPlace[];
  wikiMetaMap: Record<string, WikiMeta>;
}

const THEMES = [
  'All',
  'Amaravati Core',
  'Spiritual & Heritage',
  'Hills & Eco',
  'Coastal & Canyons',
] as const;

export function TourismHistorySection({ places, wikiMetaMap }: TourismHistorySectionProps) {
  const [selectedTheme, setSelectedTheme] = useState<(typeof THEMES)[number]>('All');

  const visiblePlaces = useMemo(() => {
    if (selectedTheme === 'All') return places;
    return places.filter((p) => p.theme === selectedTheme);
  }, [places, selectedTheme]);

  return (
    <section id="tourism-history" className="border-b border-[#E7DEC9] bg-[#FBF8F3] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B44C32]">
              Heritage, Pilgrimage &amp; Landscapes
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#0E1A2B] sm:text-4xl">
              Andhra Pradesh Tourist Places &amp; Amaravati History
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565] sm:text-base">
              From the 3rd-century BCE Mahachaitya Stupa and Amaravati School of Art to Araku
              Valley, Gandikota Canyon, Lepakshi, Srisailam, and Tirupati — explore curated
              destinations paired with official tourism and historical archives.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://tourism.ap.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E1A2B] px-4 py-2.5 text-xs font-semibold text-[#FBF8F3] transition hover:bg-[#1B2F4D]"
            >
              <Compass className="h-4 w-4 text-[#D9A74A]" />
              AP Tourism Official
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://asi.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DED4BF] bg-white px-4 py-2.5 text-xs font-semibold text-[#0E1A2B] transition hover:border-[#C6922C]"
            >
              <BookOpen className="h-4 w-4 text-[#B44C32]" />
              ASI Monuments
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Amaravati Sacred History Timeline */}
        <div className="mt-10 rounded-3xl border border-[#DED4BF] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE7D6] pb-4">
            <div className="flex items-center gap-2.5">
              <History className="h-5 w-5 text-[#C6922C]" />
              <h3 className="font-display text-2xl font-bold text-[#0E1A2B]">
                Amaravati (Dhanyakataka) Historical Timeline
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-semibold">
              <a
                href="https://en.wikipedia.org/wiki/Amaravati_Stupa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B44C32] hover:underline"
              >
                Amaravati Stupa Archive <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://www.incredibleindia.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0E1A2B] hover:underline"
              >
                Incredible India <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_TIMELINE.map((node) => (
              <div
                key={node.era}
                className="relative rounded-2xl border border-[#EFE7D6] bg-[#FBF8F3] p-4"
              >
                <span className="font-mono-code inline-block rounded-md bg-[#0E1A2B] px-2.5 py-1 text-[11px] font-semibold text-[#E9C478]">
                  {node.era}
                </span>
                <h4 className="mt-3 text-sm font-bold text-[#0E1A2B]">{node.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Theme Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {THEMES.map((theme) => (
            <button
              key={theme}
              type="button"
              onClick={() => setSelectedTheme(theme)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedTheme === theme
                  ? 'bg-[#C6922C] text-white'
                  : 'border border-[#DED4BF] bg-white text-[#334155] hover:border-[#C6922C]'
              }`}
            >
              {theme}
            </button>
          ))}
        </div>

        {/* Destinations Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePlaces.map((place) => {
            const wiki = place.wikiSlug ? wikiMetaMap[place.wikiSlug] : undefined;
            const thumb = wiki?.thumbnail;

            return (
              <article
                key={place.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DED4BF] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#C6922C] hover:shadow-md"
              >
                <div>
                  {thumb ? (
                    <div className="relative h-44 w-full overflow-hidden bg-[#101E33]">
                      <img
                        src={thumb}
                        alt={place.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#0E1A2B]/85 px-3 py-1 text-[11px] font-semibold text-[#E9C478] backdrop-blur-sm">
                        {place.theme}
                      </span>
                    </div>
                  ) : (
                    <div className="flex h-20 items-center justify-between bg-gradient-to-r from-[#0E1A2B] to-[#1D3252] px-5">
                      <span className="rounded-full bg-[#D9A74A]/20 px-3 py-1 text-[11px] font-semibold text-[#E9C478]">
                        {place.theme}
                      </span>
                      <Compass className="h-5 w-5 text-[#D9A74A]/70" />
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#B44C32]">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{place.districtOrRegion}</span>
                    </div>

                    <h3 className="mt-1.5 text-lg font-bold text-[#0E1A2B]">{place.name}</h3>
                    <div className="mt-1 text-[11px] font-semibold text-[#7C5917]">
                      {place.eraOrHighlight}
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                      {place.summary}
                    </p>

                    <div className="mt-3 rounded-xl bg-[#FBF8F3] p-3 text-xs leading-relaxed text-[#334155] ring-1 ring-[#EFE7D6]">
                      <strong className="text-[#0E1A2B]">History Note: </strong>
                      {place.historyNote}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 border-t border-[#F1EAE0] px-5 py-3.5">
                  <a
                    href={place.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0E1A2B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1B2F4D]"
                  >
                    {place.officialLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={wiki?.url || place.historyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#DED4BF] px-3 py-2 text-xs font-semibold text-[#0E1A2B] transition hover:border-[#C6922C]"
                  >
                    {place.historyLabel}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
