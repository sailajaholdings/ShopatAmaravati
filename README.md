# ShopAtAmaravati.in

Official Amaravati Capital Region & Andhra Pradesh Civic, Real Estate, Governance, Heritage, and Events Portal.

## Features
- **Sacred & Official Amaravati Symbol Hero:** Features the *Purna Kumbha* (Purna Ghataka) inside the *Dhamma Chakka* inspired by the 3rd-century BCE Amaravati Mahachaitya Stupa.
- **Amaravati Real Estate Explorer (Slides + Grid):** Browse AP-RERA registered & APCRDA-approved plots, apartments, villas, and LPS returnable plots across Thullur, Mangalagiri, Tadepalle, Kaza, and Tadikonda.
- **What's Happening in Amaravati by Govt.:** Tracks World Bank + ADB AISCCDP, HUDCO Phase-1 financing, Secretariat/HoD Towers, Legislative Assembly & High Court, Quantum Valley, AIIMS Mangalagiri, VIT-AP/SRM-AP/NID, and arterial trunk roads.
- **AP Govt Approvals Directory:** Direct links to APCRDA, APCRDA Works, AP RERA, APDPMS, Meebhoomi, IGRS AP, Single Desk, APPCB, Fire Services, MeeSeva, Grama/Ward Sachivalayam, APUFIDC, e-Procurement, and AP DISCOMs.
- **AP Tourist Places & Amaravati History:** Historical timeline + state-wide heritage explorer with official ASI, Incredible India, AP Tourism, and Wikipedia archive links.
- **AP Government Events Calendar:** Visakha Utsav, Flamingo Festival, Araku Balloon/Chali Utsav, Amaravati Festivals, Lepakshi Utsav, and more.

## Development
```bash
npm install
npm run dev
```

## Refresh Crawled Portal & Heritage Metadata
```bash
npm run crawl
```

## Production Build
```bash
npm run build
```

## Security Posture
- 100% static frontend architecture (no backend runtime, no database, no server-side sessions, and zero API secrets or credentials stored in code).
- Strict `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `HSTS` configured via `public/_headers` (Netlify/Cloudflare Pages) and `vercel.json` (Vercel).
- All external links open with `rel="noopener noreferrer"`.
