import { ExternalLink, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  crawledAt?: string;
}

const NAV_LINKS = [
  { href: '#real-estate', label: 'Real Estate Slides' },
  { href: '#govt-projects', label: 'Govt Projects' },
  { href: '#approvals', label: 'AP Govt Portals' },
  { href: '#tourism-history', label: 'Tourism & History' },
  { href: '#events', label: 'AP Events' },
];

export function Navbar({ crawledAt }: NavbarProps) {
  const formattedDate = crawledAt
    ? new Date(crawledAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Live Directory';

  return (
    <header className="sticky top-0 z-50 border-b border-[#C6922C]/20 bg-[#0E1A2B]/95 text-[#FBF8F3] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9A74A]/50 bg-[#172842] shadow-inner transition group-hover:border-[#D9A74A]">
            <img
              src="/images/amaravati-emblem.jpg"
              alt="Amaravati Purna Kumbha Symbol"
              className="h-8 w-8 rounded-full object-cover"
            />
          </div>
          <div>
            <span className="font-display text-xl font-bold tracking-wide text-[#FBF8F3]">
              shopat<span className="text-[#D9A74A]">amaravati</span>.in
            </span>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#D9A74A]/80">
              Capital Gateway &amp; AP Guide
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#E5DFD3] transition hover:text-[#D9A74A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 sm:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified {formattedDate}
          </span>
          <a
            href="https://rera.ap.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9A74A] px-3.5 py-2 text-xs font-semibold text-[#0E1A2B] transition hover:bg-[#E7BA64]"
          >
            AP RERA
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Mobile quick-scroll bar */}
      <div className="flex gap-4 overflow-x-auto border-t border-white/10 px-4 py-2 lg:hidden">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="whitespace-nowrap text-xs font-medium text-[#E5DFD3] hover:text-[#D9A74A]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
