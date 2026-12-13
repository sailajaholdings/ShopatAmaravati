import { Database, ExternalLink, ShieldAlert } from 'lucide-react';

interface FooterProps {
  crawledAt?: string;
  portalsChecked?: number;
  portalsLive?: number;
}

export function Footer({ crawledAt, portalsChecked = 0, portalsLive = 0 }: FooterProps) {
  return (
    <footer className="bg-[#0B1524] py-12 text-[#CBD5E1]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-display text-2xl font-bold text-white">
              shopat<span className="text-[#D9A74A]">amaravati</span>.in
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
              Unified informational portal for Amaravati Capital Region real estate, APCRDA
              projects, Andhra Pradesh government approval portals, heritage archives, and state
              cultural events.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9A74A]">
              <Database className="h-4 w-4" />
              <span>Crawler &amp; Verification Telemetry</span>
            </div>
            <p className="mt-2 text-xs text-[#CBD5E1]">
              Last crawl run:{' '}
              <span className="font-mono-code text-white">
                {crawledAt ? new Date(crawledAt).toLocaleString('en-IN') : 'Initial dataset'}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Live portals verified: {portalsLive} / {portalsChecked} • Script:{' '}
              <span className="font-mono-code text-[#E9C478]">scripts/crawl_amaravati.py</span>
            </p>
          </div>

          <div className="rounded-xl border border-amber-400/20 bg-amber-500/5 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <ShieldAlert className="h-4 w-4" />
              <span>Official Due Diligence</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              Always verify final plot survey numbers, LPS allotments, and active RERA validity
              directly on{' '}
              <a
                href="https://rera.ap.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#D9A74A] underline"
              >
                rera.ap.gov.in <ExternalLink className="h-3 w-3" />
              </a>{' '}
              and{' '}
              <a
                href="https://crda.ap.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[#D9A74A] underline"
              >
                crda.ap.gov.in <ExternalLink className="h-3 w-3" />
              </a>{' '}
              before financial commitments.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-[#64748B]">
          © {new Date().getFullYear()} shopatamaravati.in • Built for Amaravati Capital Region
          discovery &amp; civic clarity.
        </div>
      </div>
    </footer>
  );
}
