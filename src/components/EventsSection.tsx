import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { GovtEvent } from '../data/amaravatiData';

interface EventsSectionProps {
  events: GovtEvent[];
}

const EVENT_CATEGORIES = [
  'All',
  'Coastal & Mega Fest',
  'Eco & Adventure',
  'Heritage & Literary',
  'Spiritual & Circuit',
  'Travel & Investment',
] as const;

export function EventsSection({ events }: EventsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof EVENT_CATEGORIES)[number]>('All');

  const visibleEvents = useMemo(() => {
    if (selectedCategory === 'All') return events;
    return events.filter((e) => e.category === selectedCategory);
  }, [events, selectedCategory]);

  return (
    <section id="events" className="border-b border-[#E7DEC9] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B44C32]">
              State Cultural &amp; Tourism Roadmap
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#0E1A2B] sm:text-4xl">
              Andhra Pradesh Government Events &amp; Festivals
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4B5565] sm:text-base">
              Signature state-hosted coastal festivals, wildlife and eco-tourism events, spiritual
              circuits, and heritage utsavs featured on AP Tourism’s official events calendar.
            </p>
          </div>

          <a
            href="https://tourism.ap.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl bg-[#C6922C] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#B28122]"
          >
            <Calendar className="h-4 w-4" />
            Official AP Tourism Events Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter */}
        <div className="mt-7 flex flex-wrap gap-2">
          {EVENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-[#0E1A2B] text-[#E9C478]'
                  : 'border border-[#DED4BF] bg-[#FBF8F3] text-[#334155] hover:border-[#C6922C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {visibleEvents.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E6DDD0] bg-[#FBF8F3] p-6 transition hover:border-[#C6922C] hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1A2B] px-3 py-1 text-[11px] font-semibold text-[#E9C478]">
                    <Sparkles className="h-3 w-3" />
                    {ev.category}
                  </span>
                  <span className="font-mono-code rounded-md bg-[#EAE2D3] px-2.5 py-1 text-[11px] font-semibold text-[#5C4415]">
                    {ev.season}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-[#0E1A2B]">{ev.name}</h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64748B]">
                  <span className="inline-flex items-center gap-1 text-[#B44C32] font-medium">
                    <MapPin className="h-3.5 w-3.5" />
                    {ev.location}
                  </span>
                  <span>Organizer: {ev.organizer}</span>
                </div>

                <ul className="mt-4 space-y-2">
                  {ev.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-xs text-[#334155]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[#E8E0D1] pt-3.5">
                <a
                  href={ev.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E1A2B] hover:text-[#B44C32]"
                >
                  Check Updates on {ev.officialLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
