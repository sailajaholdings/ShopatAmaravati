import { useMemo } from 'react';
import {
  GOVT_EVENTS,
  GOVT_PORTALS,
  GOVT_PROJECTS,
  REAL_ESTATE_PROJECTS,
  TOURIST_PLACES,
} from './data/amaravatiData';
import crawledMeta from './data/crawledMeta.json';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { GovtPortalsSection } from './components/GovtPortalsSection';
import { GovtProjectsSection } from './components/GovtProjectsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { RealEstateSection } from './components/RealEstateSection';
import { TourismHistorySection } from './components/TourismHistorySection';

interface CrawledMetaShape {
  crawledAt?: string;
  portalsChecked?: number;
  portals?: Array<{
    id: string;
    status?: number | null;
    reachable?: boolean;
    title?: string;
  }>;
  heritageWiki?: Record<
    string,
    {
      title?: string;
      extract?: string;
      thumbnail?: string;
      url?: string;
    }
  >;
}

const meta = crawledMeta as CrawledMetaShape;

export default function App() {
  const crawlStatusMap = useMemo(() => {
    const map: Record<string, { id: string; status?: number | null; reachable?: boolean; title?: string }> = {};
    for (const item of meta.portals ?? []) {
      map[item.id] = item;
    }
    return map;
  }, []);

  const portalsLiveCount = useMemo(
    () => (meta.portals ?? []).filter((p) => p.status === 200).length,
    []
  );

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#141D2B]">
      <Navbar crawledAt={meta.crawledAt} />

      <main>
        <HeroSection
          realEstateCount={REAL_ESTATE_PROJECTS.length}
          govtProjectsCount={GOVT_PROJECTS.length}
          portalsCount={GOVT_PORTALS.length}
          touristCount={TOURIST_PLACES.length}
        />

        <RealEstateSection projects={REAL_ESTATE_PROJECTS} />

        <GovtProjectsSection projects={GOVT_PROJECTS} />

        <GovtPortalsSection portals={GOVT_PORTALS} crawlStatusMap={crawlStatusMap} />

        <TourismHistorySection
          places={TOURIST_PLACES}
          wikiMetaMap={meta.heritageWiki ?? {}}
        />

        <EventsSection events={GOVT_EVENTS} />
      </main>

      <Footer
        crawledAt={meta.crawledAt}
        portalsChecked={meta.portalsChecked}
        portalsLive={portalsLiveCount}
      />
    </div>
  );
}
