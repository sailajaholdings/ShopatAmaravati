export type PropertyCategory = 'All' | 'Plots' | 'Apartments' | 'Villas' | 'Govt / LPS';

export interface RealEstateProject {
  id: string;
  name: string;
  developer: string;
  corridor: string;
  mandal: string;
  category: Exclude<PropertyCategory, 'All'>;
  reraId: string;
  approvalBody: string;
  configurations: string;
  priceIndication: string;
  status: string;
  highlights: string[];
  verifyUrl: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface GovtProject {
  id: string;
  title: string;
  sector: 'Governance' | 'Deep-Tech & Education' | 'Healthcare' | 'Trunk & Mobility' | 'Multilateral Funding' | 'Housing';
  agency: string;
  scaleOrBudget: string;
  status: string;
  summary: string;
  officialUrl: string;
  officialLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
}

export interface GovtPortal {
  id: string;
  crawlId?: string;
  name: string;
  department: string;
  category: 'Land & Revenue' | 'Planning & RERA' | 'Business & Environment' | 'Citizen & Tenders' | 'Utilities & Urban';
  url: string;
  approvalsHandled: string[];
  description: string;
}

export interface TouristPlace {
  id: string;
  name: string;
  districtOrRegion: string;
  theme: 'Amaravati Core' | 'Spiritual & Heritage' | 'Hills & Eco' | 'Coastal & Canyons';
  eraOrHighlight: string;
  summary: string;
  historyNote: string;
  wikiSlug?: string;
  officialUrl: string;
  officialLabel: string;
  historyUrl: string;
  historyLabel: string;
}

export interface GovtEvent {
  id: string;
  name: string;
  location: string;
  season: string;
  category: 'Coastal & Mega Fest' | 'Eco & Adventure' | 'Heritage & Literary' | 'Spiritual & Circuit' | 'Travel & Investment';
  organizer: string;
  highlights: string[];
  officialUrl: string;
  officialLabel: string;
}

export const HERITAGE_TIMELINE = [
  {
    era: '3rd Century BCE',
    title: 'Ashokan Foundation of Mahachaitya',
    detail:
      'Ancient Dhanyakataka (modern Amaravati) rises on the southern bank of the Krishna River as a major Mauryan Buddhist monastic center.',
  },
  {
    era: '1st – 3rd Century CE',
    title: 'Satavahana Era & Amaravati School of Art',
    detail:
      'Renowned white Palnad limestone bas-reliefs, Jataka medallions, and the sacred Purna Ghataka (vase of plenty) flourish alongside Gandhara and Mathura schools.',
  },
  {
    era: '1797 CE',
    title: 'Rediscovery by Colin Mackenzie',
    detail:
      'British Surveyor General Colin Mackenzie documents the Mahachaitya ruins; key limestone sculptures are preserved at Amaravati Archaeological Museum, Chennai, New Delhi, and the British Museum.',
  },
  {
    era: 'Nov 14, 2018 – Present',
    title: 'Official State Emblem & Capital Revival',
    detail:
      'Andhra Pradesh adopts the Purna Ghataka inside the Dhamma Chakka from Amaravati Stupa motifs as its official State Emblem while developing the modern Amaravati Capital City.',
  },
];

export const REAL_ESTATE_PROJECTS: RealEstateProject[] = [
  {
    id: 'amaravati-township-phase-2',
    name: 'Amaravati Township Phase 2',
    developer: 'APCRDA',
    corridor: 'Mangalagiri / Nowluru',
    mandal: 'Mangalagiri',
    category: 'Govt / LPS',
    reraId: 'P07120039994',
    approvalBody: 'APCRDA & AP RERA',
    configurations: 'Open Residential Layout Plots',
    priceIndication: 'Govt / APCRDA Allotment & Resale',
    status: 'AP RERA Registered',
    highlights: [
      'Official APCRDA planned layout in the Nowluru-Mangalagiri belt',
      'Direct access to capital arterial corridors and NH-16',
      'Verifiable directly via AP RERA registration P07120039994',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://crda.ap.gov.in/',
    sourceLabel: 'APCRDA Portal',
  },
  {
    id: 'happy-nest-nelapadu',
    name: 'Happy Nest',
    developer: 'APCRDA',
    corridor: 'Nelapadu, Amaravati Core',
    mandal: 'Thullur',
    category: 'Govt / LPS',
    reraId: 'APCRDA Smart Housing',
    approvalBody: 'APCRDA',
    configurations: '2 & 3 BHK Smart High-Rise Apartments (14.46 Acres)',
    priceIndication: 'APCRDA Residential Towers',
    status: 'Capital Housing Flagship',
    highlights: [
      '14.46-acre gated high-rise residential community by APCRDA',
      'Located near Secretariat, High Court & Seed Access corridor',
      'Smart-city infrastructure, landscaped greens, and clubhouse',
    ],
    verifyUrl: 'https://crda.ap.gov.in/',
    sourceUrl: 'https://happynest.live/',
    sourceLabel: 'Happy Nest Portal',
  },
  {
    id: 'aparna-amaravati-one',
    name: 'Aparna Amaravati One',
    developer: 'Aparna Constructions',
    corridor: 'Tadepalle – Vijayawada Gateway',
    mandal: 'Tadepalle',
    category: 'Apartments',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: '3 & 4 BHK Luxury High-Rise Flats (~9.29 Acres)',
    priceIndication: 'Premium High-Rise Segment',
    status: 'Active Flagship Development',
    highlights: [
      'Large ~9.29-acre gated high-rise community near NH-16 & Krishna riverfront',
      'Expansive clubhouse and resort-grade residential amenities',
      'Immediate connectivity to Vijayawada, Mangalagiri, and Amaravati core',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.aparnaconstructions.com/',
    sourceLabel: 'Aparna Constructions',
  },
  {
    id: 'sri-vallabha-gardens',
    name: 'Sri Vallabha Gardens',
    developer: 'Sri Vallabha Developers',
    corridor: 'Tadikonda Cross Roads',
    mandal: 'Tadikonda',
    category: 'Villas',
    reraId: 'P07130066155',
    approvalBody: 'APCRDA & AP RERA',
    configurations: 'CRDA Plots & 4 BHK Duplex Villas',
    priceIndication: 'Mixed Gated Plots & Luxury Villas',
    status: 'AP RERA Registered',
    highlights: [
      'Gated mixed-residential layout near Tadikonda Cross Roads',
      'Offers both CRDA-approved open plots and 4 BHK duplex villas',
      'Registered under AP RERA ID P07130066155',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://rera.ap.gov.in/',
    sourceLabel: 'Verify on AP RERA',
  },
  {
    id: 'srks-sreecity-riverstone',
    name: 'SRKs Sreecity Riverstone',
    developer: 'SRK Infra',
    corridor: 'Tadepalle',
    mandal: 'Tadepalle',
    category: 'Apartments',
    reraId: 'P07110036364',
    approvalBody: 'AP RERA & APCRDA',
    configurations: '2 & 3 BHK Residential Apartments',
    priceIndication: 'Mid-to-Premium Apartment Range',
    status: 'AP RERA Registered',
    highlights: [
      'RERA-registered multi-storey apartment community in Tadepalle',
      'Convenient access to Prakasam Barrage and NH-16 corridor',
      'Registered under AP RERA ID P07110036364',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.99acres.com/',
    sourceLabel: '99acres Listings',
  },
  {
    id: 'pvr-megha-icon-bhavishyahills',
    name: 'PVR Megha Icon & Bhavishyahills',
    developer: 'PVR Group',
    corridor: 'Tadepalle',
    mandal: 'Tadepalle',
    category: 'Villas',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: '2, 3, 4 BHK Apartments, Independent Floors & Villas',
    priceIndication: '₹2.95 Cr – ₹5.20 Cr+ (Villa Tier) / Flats',
    status: 'Multi-Segment Community',
    highlights: [
      'Spans apartments, independent floors, and gated villa living',
      'Situated in Tadepalle between Vijayawada & Amaravati Seed Capital',
      'Clubhouse, landscaped zones, and security infrastructure',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.magicbricks.com/',
    sourceLabel: 'Magicbricks',
  },
  {
    id: 'rgc-euphoria',
    name: 'RGC Euphoria',
    developer: 'RGC Group',
    corridor: 'Mangalagiri / NH-16 Corridor',
    mandal: 'Mangalagiri',
    category: 'Apartments',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: '2 & 3 BHK Apartments (850 – 1,400+ sq. ft.)',
    priceIndication: '₹32L – ₹95L Corridor Range',
    status: 'Under Construction (Possession ~2027)',
    highlights: [
      'Positioned along the high-demand Vijayawada–Guntur Expressway belt',
      'Modern 2 & 3 BHK floor plans targeting capital-region professionals',
      'Close to AIIMS Mangalagiri and IT/university hubs',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.magicbricks.com/',
    sourceLabel: 'Magicbricks',
  },
  {
    id: 'v-cube-pranavi-elite',
    name: 'V Cube Pranavi Elite',
    developer: 'V Cube / Pranavi',
    corridor: 'Ippatam, Mangalagiri',
    mandal: 'Mangalagiri',
    category: 'Apartments',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: '2 & 3 BHK Apartments',
    priceIndication: 'Ready-to-Move Apartment Tier',
    status: 'Ready to Move',
    highlights: [
      'Located in Ippatam near Mangalagiri and capital approach roads',
      'Ready-to-move 2 & 3 BHK residential units',
      'Quick access to AIIMS Mangalagiri and NH-16',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://housing.com/',
    sourceLabel: 'Housing.com',
  },
  {
    id: 'tricity-reserve-kaza',
    name: 'Tricity Reserve & Triaxis',
    developer: 'Tricity Developers',
    corridor: 'Kaza, Mangalagiri',
    mandal: 'Mangalagiri',
    category: 'Plots',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: 'Residential Open Villa Plots',
    priceIndication: '₹1,700 – ₹4,500+ / sq. ft. Corridor',
    status: 'AP RERA Plotted Layout',
    highlights: [
      'Strategic Kaza / Mangalagiri location near Kaza Tollgate & SRM-AP',
      'Blacktop roads, underground drainage, and gated layout infrastructure',
      'Verify exact layout release on APCRDA & AP RERA',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.99acres.com/',
    sourceLabel: '99acres Listings',
  },
  {
    id: 'sunsiri-rise-lotus',
    name: 'Sunsiri The Rise / The Lotus',
    developer: 'Sunsiri Infra',
    corridor: 'Kaza & Tadikonda',
    mandal: 'Mangalagiri / Tadikonda',
    category: 'Plots',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: 'CRDA-Approved Residential Plots',
    priceIndication: '₹1,700 – ₹4,500+ / sq. ft. Corridor',
    status: 'Active Plotted Venture',
    highlights: [
      'Includes The Rise, The Rise 2 (Kaza), and The Lotus (Tadikonda)',
      'Underground utilities, landscaped parks, and avenue plantation',
      'Proximate to SRM University-AP and E-3 / NH-16 connectors',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.99acres.com/',
    sourceLabel: '99acres Listings',
  },
  {
    id: 'evergreens-kohinoor',
    name: 'Evergreens Kohinoor',
    developer: 'Evergreens Developers',
    corridor: 'Tadikonda',
    mandal: 'Tadikonda',
    category: 'Plots',
    reraId: 'AP RERA Certified',
    approvalBody: 'APCRDA & AP RERA',
    configurations: 'Large-Scale Residential Land & Plots',
    priceIndication: 'Capital Corridor Plotted Tier',
    status: 'AP RERA Certified',
    highlights: [
      'Large plotted development in the Tadikonda capital growth belt',
      'Clear RERA certification and structured layout amenities',
      'Accessible from Amaravati core and Guntur Outer Ring alignments',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://housing.com/',
    sourceLabel: 'Housing.com',
  },
  {
    id: 'bliss-valley-tadepalle',
    name: 'Bliss Valley & Bhramara Icon City',
    developer: 'Regional CRDA Developers',
    corridor: 'Tadepalle & Tadikonda',
    mandal: 'Tadepalle / Tadikonda',
    category: 'Plots',
    reraId: 'AP RERA Registered',
    approvalBody: 'APCRDA & AP RERA',
    configurations: 'Gated Community Open Plots',
    priceIndication: '₹1,700 – ₹4,500+ / sq. ft. Corridor',
    status: 'APCRDA / RERA Approved',
    highlights: [
      'BT/CC internal roads, entrance arches, and 24/7 gated security',
      'Covers Tadepalle growth pockets (Bliss Valley) and Tadikonda (Sri Bhramara Icon City)',
      'Always verify individual survey numbers via Meebhoomi & IGRS EC',
    ],
    verifyUrl: 'https://rera.ap.gov.in/',
    sourceUrl: 'https://www.99acres.com/',
    sourceLabel: '99acres Listings',
  },
  {
    id: 'lps-returnable-plots',
    name: 'LPS Returnable Plots (Capital Core)',
    developer: 'APCRDA Land Pooling Scheme',
    corridor: 'Thullur, Mandadam, Nelapadu, Velagapudi',
    mandal: 'Thullur',
    category: 'Govt / LPS',
    reraId: 'APCRDA LPS Allotment',
    approvalBody: 'APCRDA',
    configurations: 'Serviced Residential & Commercial Returnable Plots',
    priceIndication: 'Market Resale (Plot-Number Verified)',
    status: 'Trunk Infra Returning Underway',
    highlights: [
      'Allotted by APCRDA to capital-region farmers under the Land Pooling Scheme',
      'Requires checking original APCRDA allotment letter, survey no. & IGRS title',
      'Directly benefits from World Bank / ADB / HUDCO trunk infrastructure rollout',
    ],
    verifyUrl: 'https://crda.ap.gov.in/',
    sourceUrl: 'https://works.apcrda.org/',
    sourceLabel: 'APCRDA Works',
  },
];

export const GOVT_PROJECTS: GovtProject[] = [
  {
    id: 'aisccdp-wb-adb',
    title: 'Amaravati Inclusive & Sustainable Capital City Development Program (AISCCDP)',
    sector: 'Multilateral Funding',
    agency: 'World Bank + Asian Development Bank (ADB) via APCRDA',
    scaleOrBudget: '₹15,000 Cr (~US$ 1.6B: $800M WB + $788M ADB)',
    status: 'Active Implementation & Joint Missions (2025–2026)',
    summary:
      'Joint multilateral financing package funding climate-resilient trunk infrastructure, flood mitigation, environmental/social safeguards (ESMPs), and farmer grievance redressal across Amaravati.',
    officialUrl: 'https://www.worldbank.org/',
    officialLabel: 'World Bank',
    secondaryUrl: 'https://www.adb.org/',
    secondaryLabel: 'ADB Portal',
  },
  {
    id: 'hudco-phase-1',
    title: 'HUDCO Phase-1 Capital Infrastructure Financing',
    sector: 'Multilateral Funding',
    agency: 'HUDCO & APCRDA',
    scaleOrBudget: '₹11,000 Cr Loan (part of ₹26,000 Cr Phase-1 requirement)',
    status: 'Agreement Signed (March 2025) & Operational',
    summary:
      'Landmark domestic institutional loan signed in March 2025 backing Phase-1 core capital city construction, utility networks, and master plan tenders scaling past ₹81,000 crore.',
    officialUrl: 'https://works.apcrda.org/',
    officialLabel: 'APCRDA Works Dashboard',
    secondaryUrl: 'https://crda.ap.gov.in/',
    secondaryLabel: 'APCRDA Portal',
  },
  {
    id: 'secretariat-hod-towers',
    title: 'Amaravati Government Complex: Secretariat & HoD Towers',
    sector: 'Governance',
    agency: 'APCRDA / State Infrastructure',
    scaleOrBudget: 'Multi-million sq. ft. GAD & Head of Departments Towers',
    status: 'Active Execution & Facade / Interior Push',
    summary:
      'High-rise administrative towers designed along the central green spine (Foster + Partners masterplan) to house state ministries and Heads of Departments.',
    officialUrl: 'https://crda.ap.gov.in/',
    officialLabel: 'APCRDA Master Plan',
    secondaryUrl: 'https://works.apcrda.org/',
    secondaryLabel: 'Works Tracker',
  },
  {
    id: 'legislative-assembly-high-court',
    title: 'Iconic Legislative Assembly & AP High Court Complex',
    sector: 'Governance',
    agency: 'APCRDA (Masterplan: Foster + Partners)',
    scaleOrBudget: '50+ Court Halls (High Court) & Iconic Assembly Spire',
    status: 'Tendering & Active Construction Monitoring',
    summary:
      'Flagship democratic landmarks featuring the freshwater-surrounded square Legislative Assembly with iconic spire and an expanded High Court judicial complex.',
    officialUrl: 'https://crda.ap.gov.in/apcrdav2/Views/MasterPlans.aspx',
    officialLabel: 'Master Plans',
    secondaryUrl: 'https://crda.ap.gov.in/apcrdav2/Views/Tenders.aspx',
    secondaryLabel: 'APCRDA Tenders',
  },
  {
    id: 'quantum-valley',
    title: 'Amaravati Quantum Valley Twin Towers (T1 & T2)',
    sector: 'Deep-Tech & Education',
    agency: 'Govt of AP, IBM, TCS, L&T & SRM University-AP',
    scaleOrBudget: '₹1,000+ Cr Twin Towers (Contracted to L&T)',
    status: 'Approved & Under Construction',
    summary:
      'Aligned with India’s National Quantum Mission, hosting quantum cloud infrastructure, advanced data centers, and open-access testing laboratories alongside academic partner SRM-AP.',
    officialUrl: 'https://srmap.edu.in/',
    officialLabel: 'SRM-AP Partner',
    secondaryUrl: 'https://crda.ap.gov.in/',
    secondaryLabel: 'APCRDA Portal',
  },
  {
    id: 'aiims-mangalagiri',
    title: 'AIIMS Mangalagiri (Expanded Tertiary Medical Campus)',
    sector: 'Healthcare',
    agency: 'Ministry of Health & Family Welfare, Govt of India',
    scaleOrBudget: '~970-Bed Capacity + Specialized Burns & Plastic Surgery',
    status: 'Operational & Expanding',
    summary:
      'Premier All India Institute of Medical Sciences serving the Amaravati capital region with full OPD/IPD care, medical education, and specialized clinical wings.',
    officialUrl: 'https://www.aiimsmangalagiri.edu.in/',
    officialLabel: 'AIIMS Mangalagiri',
  },
  {
    id: 'vit-srm-nid-campuses',
    title: 'University & Design Ecosystem: VIT-AP, SRM-AP & NID Amaravati',
    sector: 'Deep-Tech & Education',
    agency: 'VIT-AP, SRM University-AP, NID & Knowledge Partners',
    scaleOrBudget: 'Multi-campus Higher Education & Research Belt',
    status: 'Fully Operational Campuses',
    summary:
      'Anchor universities driving engineering, quantum research, and industrial design talent in Amaravati, alongside planned additions like Amrita University and BITS Pilani AI Plus campus.',
    officialUrl: 'https://vitap.ac.in/',
    officialLabel: 'VIT-AP',
    secondaryUrl: 'https://www.nid.ac.in/',
    secondaryLabel: 'NID Portal',
  },
  {
    id: 'arterial-roads-trunk',
    title: 'Seed Access (E-3), E-1, E-13, E-15 Roads & Trunk Infrastructure',
    sector: 'Trunk & Mobility',
    agency: 'APCRDA & ADCL (with AIIB / HUDCO pipelines)',
    scaleOrBudget: 'Arterial Roads, Elevated Corridors, ROBs, STPs & ICT Ducts',
    status: 'Field Inspections & Active Execution',
    summary:
      'Connects Mangalagiri, AIIMS, and Nidamarru gateways with utility ducts (power/ICT), climate-resilient stormwater drains, water supply, and serviced LPS farmer plots.',
    officialUrl: 'https://works.apcrda.org/',
    officialLabel: 'APCRDA Works',
    secondaryUrl: 'https://www.aiib.org/',
    secondaryLabel: 'AIIB Portal',
  },
  {
    id: 'govt-housing-quarters',
    title: 'AIS Officers, Judges, MLA/MLC & NGO Residential Quarters + Happy Nest',
    sector: 'Housing',
    agency: 'APCRDA',
    scaleOrBudget: 'Multi-tower Government & Citizen Housing Enclaves',
    status: 'Finishing Touches & Occupancy Prep',
    summary:
      'Completion works on residential towers for All India Services officers, legislators, judicial officers, and non-gazetted employees, alongside the 14.46-acre Happy Nest project.',
    officialUrl: 'https://works.apcrda.org/',
    officialLabel: 'Progress Tracker',
    secondaryUrl: 'https://happynest.live/',
    secondaryLabel: 'Happy Nest',
  },
];

export const GOVT_PORTALS: GovtPortal[] = [
  {
    id: 'apcrda',
    crawlId: 'apcrda',
    name: 'APCRDA Official Portal',
    department: 'AP Capital Region Development Authority',
    category: 'Planning & RERA',
    url: 'https://crda.ap.gov.in/',
    approvalsHandled: ['Capital Master Plans', 'Layout Release', 'Land Pooling (LPS)', 'Zoning Regulations'],
    description: 'Primary authority for Amaravati planning, LPS returnable plot verification, master plans, and public notifications.',
  },
  {
    id: 'apcrda-works',
    crawlId: 'apcrda-works',
    name: 'APCRDA Works & Projects Dashboard',
    department: 'APCRDA Engineering & Monitoring',
    category: 'Planning & RERA',
    url: 'https://works.apcrda.org/',
    approvalsHandled: ['Physical Progress', 'Financial Releases', 'Active Packages', 'Tenders Status'],
    description: 'Live project monitoring dashboard tracking capital city road, housing, and governance building works.',
  },
  {
    id: 'aprera',
    crawlId: 'aprera',
    name: 'AP RERA (Real Estate Regulatory Authority)',
    department: 'Municipal Admin & Urban Development',
    category: 'Planning & RERA',
    url: 'https://rera.ap.gov.in/',
    approvalsHandled: ['Project Registration', 'Agent Registration', 'Escrow Disclosures', 'Buyer Grievances'],
    description: 'Verify mandatory RERA IDs (e.g., P07120039994), approved layouts, promoter filings, and completion timelines.',
  },
  {
    id: 'apdpms',
    crawlId: 'apdpms',
    name: 'APDPMS (Development Permission System)',
    department: 'Directorate of Town & Country Planning (DTCP)',
    category: 'Planning & RERA',
    url: 'https://apdpms.ap.gov.in/',
    approvalsHandled: ['Building Permits', 'Layout Approvals', 'NALA Land Use Change', 'Occupancy Certificates'],
    description: 'Unified automated urban planning portal (also via portal.apdpms.ap.gov.in) for building plan sanctions and LRS/BPS.',
  },
  {
    id: 'meebhoomi',
    crawlId: 'meebhoomi',
    name: 'Meebhoomi Land Records',
    department: 'Revenue Department, Govt of AP',
    category: 'Land & Revenue',
    url: 'https://meebhoomi.ap.gov.in/',
    approvalsHandled: ['Adangal / Pahani', 'ROR 1-B', 'FMB Sketch Maps', 'Village Maps & e-Passbook'],
    description: 'Verify survey numbers, agricultural/rural land ownership, and boundary sketches before buying land.',
  },
  {
    id: 'igrs',
    crawlId: 'igrs',
    name: 'IGRS AP (Registration & Stamps)',
    department: 'Inspector General of Registration & Stamps',
    category: 'Land & Revenue',
    url: 'https://registration.ap.gov.in/',
    approvalsHandled: ['Encumbrance Certificate (EC)', 'Market Value Check', 'Certified Deed Copies', 'Slot Booking'],
    description: 'Essential check for Encumbrance Certificates (EC), prohibited property lists, stamp duty calculation, and deed registration.',
  },
  {
    id: 'singledesk',
    crawlId: 'singledesk',
    name: 'AP Single Desk Portal',
    department: 'AP Industries & Commerce Department',
    category: 'Business & Environment',
    url: 'https://www.apindustries.gov.in/',
    approvalsHandled: ['Common Application Form (CAF)', 'Pre-Establishment', 'Pre-Operation', 'Industrial Incentives'],
    description: 'Single-window Ease of Doing Business clearance gateway for factories, commercial setups, and investors.',
  },
  {
    id: 'appcb',
    crawlId: 'appcb',
    name: 'AP Pollution Control Board (APPCB)',
    department: 'Environment, Forests, Science & Technology',
    category: 'Business & Environment',
    url: 'https://pcb.ap.gov.in/',
    approvalsHandled: ['Consent for Establishment (CFE)', 'Consent for Operation (CFO)', 'OCMMS Filings'],
    description: 'Environmental clearances and pollution consent tracking (integrated with apocmms.nic.in).',
  },
  {
    id: 'apfire',
    crawlId: 'apfire',
    name: 'AP State Disaster Response & Fire Services',
    department: 'Home Department, Govt of AP',
    category: 'Business & Environment',
    url: 'https://fireservices.ap.gov.in/',
    approvalsHandled: ['Fire NOC (High-Rises)', 'Commercial Building Fire Clearance', 'Event Safety NOC'],
    description: 'Mandatory Fire No-Objection Certificates for apartments, commercial complexes, hospitals, and public gatherings.',
  },
  {
    id: 'meeseva',
    name: 'MeeSeva Citizen Services Portal',
    department: 'ITE&C Department, Govt of AP',
    category: 'Citizen & Tenders',
    url: 'http://meeseva.gov.in/',
    approvalsHandled: ['Income & Caste Certificates', 'Market Value Certificates', 'Mutation & Revenue Services'],
    description: 'Flagship G2C digital service gateway delivering certified revenue, municipal, and citizen documents.',
  },
  {
    id: 'grama',
    crawlId: 'grama',
    name: 'Grama & Ward Sachivalayam',
    department: 'Village & Ward Secretariats Dept',
    category: 'Citizen & Tenders',
    url: 'https://gramasachivalayam.ap.gov.in/',
    approvalsHandled: ['Local Licenses', 'Welfare & Citizen Certificates', 'Grievance Tracking'],
    description: 'Decentralized grassroots secretariat portal handling local municipal/panchayat certificates and services.',
  },
  {
    id: 'eproc',
    crawlId: 'eproc',
    name: 'AP e-Procurement Portal',
    department: 'AP Technology Services (APTS)',
    category: 'Citizen & Tenders',
    url: 'https://tender.apeprocurement.gov.in/',
    approvalsHandled: ['Govt Tender Bidding', 'Contractor Registration', 'Public Auction Notices'],
    description: 'Official e-tendering platform for all state departments, APCRDA works, and local body procurements.',
  },
  {
    id: 'apufidc',
    crawlId: 'apufidc',
    name: 'APUFIDC (Urban Infrastructure)',
    department: 'Municipal Admin & Urban Development',
    category: 'Utilities & Urban',
    url: 'https://apufidc.ap.gov.in/',
    approvalsHandled: ['Urban Infra Financing', 'Municipal Asset Works', 'Civic Project Monitoring'],
    description: 'Monitors financing and execution of urban infrastructure and municipal development across AP.',
  },
  {
    id: 'apepdcl',
    name: 'APEPDCL (Eastern Power DISCOM)',
    department: 'Energy Department, Govt of AP',
    category: 'Utilities & Urban',
    url: 'https://www.apeasternpower.com/',
    approvalsHandled: ['New HT/LT Connections', 'Load Enhancement', 'Solar Net Metering'],
    description: 'Power distribution approvals and connections for Coastal North & Eastern Andhra districts.',
  },
  {
    id: 'apspdcl',
    name: 'APSPDCL (Southern Power DISCOM)',
    department: 'Energy Department, Govt of AP',
    category: 'Utilities & Urban',
    url: 'https://www.apspdcl.in/',
    approvalsHandled: ['New Power Connections', 'Commercial Load Sanction', 'Online Billing'],
    description: 'Electricity utility connections and load approvals for Southern & Central AP zones.',
  },
];

export const TOURIST_PLACES: TouristPlace[] = [
  {
    id: 'amaravati-stupa',
    name: 'Amaravati Mahachaitya (Great Stupa) & ASI Museum',
    districtOrRegion: 'Amaravati (Palnadu / Capital Region)',
    theme: 'Amaravati Core',
    eraOrHighlight: '3rd Century BCE • ASI Protected Monument',
    summary:
      'One of India’s oldest and largest Buddhist stupas on the banks of the Krishna River, paired with an ASI site museum holding white Palnad limestone panels, relic caskets, and Brahmi inscriptions.',
    historyNote:
      'Founded under Emperor Ashoka and expanded by the Satavahanas; birthplace of the Amaravati School of Art and linked in Vajrayana tradition to the Kalachakra teachings.',
    wikiSlug: 'Amaravati_Stupa',
    officialUrl: 'https://asi.nic.in/',
    officialLabel: 'ASI Official Portal',
    historyUrl: 'https://en.wikipedia.org/wiki/Amaravati_Stupa',
    historyLabel: 'Historical Archive',
  },
  {
    id: 'dhyana-buddha',
    name: 'Dhyana Buddha Statue & Riverfront',
    districtOrRegion: 'Amaravati, Krishna Riverbank',
    theme: 'Amaravati Core',
    eraOrHighlight: '125 ft Monument • Completed 2015',
    summary:
      'Towering 125-foot meditating Buddha overlooking the Krishna River, featuring an internal gallery depicting Amaravati’s Buddhist heritage and sculptures.',
    historyNote:
      'Celebrates Amaravati’s ancient Dhanyakataka legacy and sits steps away from the ancient Mahachaitya and river ghats.',
    wikiSlug: 'Amaravati,_Andhra_Pradesh',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://www.incredibleindia.gov.in/',
    historyLabel: 'Incredible India',
  },
  {
    id: 'amareswara-temple',
    name: 'Sri Amareswara Swamy Temple (Pancharama)',
    districtOrRegion: 'Amaravati',
    theme: 'Amaravati Core',
    eraOrHighlight: 'One of the Five Pancharama Kshetras',
    summary:
      'Revered Shaivite temple beside the Krishna River dedicated to Lord Shiva as Amareswara Swamy, making Amaravati a unique dual center of Hindu and Buddhist heritage.',
    historyNote:
      'Prominent pilgrimage landmark featured in APTDC’s annual Karthika Maasam Pancharamalu spiritual circuits.',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Amaravati,_Andhra_Pradesh',
    historyLabel: 'Amaravati History',
  },
  {
    id: 'undavalli-caves',
    name: 'Undavalli Rock-Cut Caves',
    districtOrRegion: 'Tadepalle / Amaravati Gateway',
    theme: 'Amaravati Core',
    eraOrHighlight: '4th – 5th Century CE Rock-Cut Architecture',
    summary:
      'Multi-storeyed monolithic sandstone caves carved into a hillside near the Krishna River, famed for a massive 5-meter monolithic reclining Vishnu sculpture.',
    historyNote:
      'Associated with the Vishnukundina kings and early Buddhist vihara rock-cut traditions adapted into Hindu cave shrines.',
    wikiSlug: 'Undavalli_Caves',
    officialUrl: 'https://asi.nic.in/',
    officialLabel: 'ASI Portal',
    historyUrl: 'https://en.wikipedia.org/wiki/Undavalli_Caves',
    historyLabel: 'Cave History',
  },
  {
    id: 'kondapalli-fort',
    name: 'Kondapalli Fort & Heritage Toy Craft Village',
    districtOrRegion: 'Near Vijayawada / Krishna District',
    theme: 'Amaravati Core',
    eraOrHighlight: '7th – 14th Century Hill Fort • GI Craft',
    summary:
      'Scenic hilltop fortress surrounded by lush Eastern Ghats ridges, paired with the nearby village renowned globally for hand-carved Tella Poniki wooden Kondapalli toys.',
    historyNote:
      'Built by Prolaya Vema Reddy and later fortified under the Gajapati, Vijayanagara, and Golconda rulers.',
    wikiSlug: 'Kondapalli_Fort',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Kondapalli_Fort',
    historyLabel: 'Fort History',
  },
  {
    id: 'araku-valley',
    name: 'Araku Valley & Tribal Museum',
    districtOrRegion: 'Alluri Sitarama Raju District',
    theme: 'Hills & Eco',
    eraOrHighlight: 'Eastern Ghats • Coffee Estates & Dhimsa Heritage',
    summary:
      'Misty valley surrounded by coffee plantations, Chaparai and Katiki waterfalls, and the Araku Tribal Museum showcasing indigenous arts and Dhimsa dance culture.',
    historyNote:
      'Coffee cultivation was introduced in the Eastern Ghats hills in the late 19th century, growing into globally acclaimed Araku organic tribal coffee.',
    wikiSlug: 'Araku_Valley',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Araku_Valley',
    historyLabel: 'Valley History',
  },
  {
    id: 'borra-caves',
    name: 'Borra Caves (Anantagiri Hills)',
    districtOrRegion: 'Near Araku Valley',
    theme: 'Hills & Eco',
    eraOrHighlight: '1,400m Altitude • Discovered 1807',
    summary:
      'One of India’s largest and deepest karst limestone cave systems, featuring dramatic stalactite and stalagmite formations and illuminated caverns.',
    historyNote:
      'Documented in 1807 by William King George of the Geological Survey of India; million-year-old formations carved by the Gosthani River.',
    wikiSlug: 'Borra_Caves',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Borra_Caves',
    historyLabel: 'Geology & History',
  },
  {
    id: 'gandikota',
    name: 'Gandikota Canyon & Fort',
    districtOrRegion: 'YSR Kadapa District',
    theme: 'Coastal & Canyons',
    eraOrHighlight: '1123 CE Fort • "Grand Canyon of India"',
    summary:
      'Dramatic red-granite gorge carved by the Pennar River through the Erramala hills, crowned by a sprawling medieval fort housing temples, a granary, and Jamia Masjid.',
    historyNote:
      'Founded around 1123 CE by Kapa Raya under Western Chalukya suzerainty and ruled by Pemmasani Nayaks and Golconda.',
    wikiSlug: 'Gandikota',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Gandikota',
    historyLabel: 'Fort History',
  },
  {
    id: 'lepakshi',
    name: 'Lepakshi Veerabhadra Temple',
    districtOrRegion: 'Sri Sathya Sai / Anantapur Region',
    theme: 'Spiritual & Heritage',
    eraOrHighlight: '1583 CE Vijayanagara Architecture',
    summary:
      'World-famous 16th-century temple noted for its gravity-defying "Hanging Pillar", colossal monolithic Nandi bull, and preserved Vijayanagara ceiling frescoes.',
    historyNote:
      'Commissioned by brothers Virupanna and Veeranna during the Vijayanagara Empire around 1583 CE.',
    wikiSlug: 'Lepakshi',
    officialUrl: 'https://asi.nic.in/',
    officialLabel: 'ASI Portal',
    historyUrl: 'https://en.wikipedia.org/wiki/Lepakshi',
    historyLabel: 'Lepakshi History',
  },
  {
    id: 'srisailam',
    name: 'Srisailam Mallikarjuna Jyotirlinga & Nallamala Hills',
    districtOrRegion: 'Nandyal District',
    theme: 'Spiritual & Heritage',
    eraOrHighlight: 'Jyotirlinga + Shakti Peetha Dual Shrine',
    summary:
      'Sacred Krishna riverside hill town nestled inside the Nallamala Tiger Reserve, uniquely uniting one of 12 Jyotirlingas with Bhramaramba Shakti Peetha.',
    historyNote:
      'Inscribed since the Satavahana period and extensively patronized by the Kakatiya and Vijayanagara dynasties.',
    wikiSlug: 'Srisailam',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Srisailam',
    historyLabel: 'Srisailam History',
  },
  {
    id: 'tirupati',
    name: 'Tirupati & Tirumala Sri Venkateswara Temple',
    districtOrRegion: 'Tirupati District',
    theme: 'Spiritual & Heritage',
    eraOrHighlight: 'Seshachalam Hills • Over 1,000 Years of Patronage',
    summary:
      'One of the world’s premier spiritual pilgrimage cities atop the seven Seshachalam hills, surrounded by Chandragiri Fort and Talakona waterfalls.',
    historyNote:
      'Endowed across centuries by Pallava, Chola, Pandya, and Vijayanagara rulers including Emperor Krishnadevaraya.',
    wikiSlug: 'Tirupati',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Tirupati',
    historyLabel: 'Tirupati History',
  },
  {
    id: 'visakhapatnam',
    name: 'Visakhapatnam Coast, INS Kursura & Simhachalam',
    districtOrRegion: 'Visakhapatnam',
    theme: 'Coastal & Canyons',
    eraOrHighlight: 'Ancient Kalinga Port • 11th c. Simhachalam',
    summary:
      'Bay of Bengal port city uniting RK & Rushikonda beaches, Kailasagiri hilltop, the INS Kursura Submarine Museum, and the 11th-century Simhachalam temple.',
    historyNote:
      'Maritime trading history linked with ancient Kalinga and Roman sea routes; Simhachalam shows Chola and Eastern Ganga artistry.',
    wikiSlug: 'Visakhapatnam',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Visakhapatnam',
    historyLabel: 'Vizag History',
  },
  {
    id: 'papikondalu',
    name: 'Papikondalu (Papi Hills) Godavari Gorge',
    districtOrRegion: 'Godavari Basin',
    theme: 'Hills & Eco',
    eraOrHighlight: 'River Cruise Gorge & Tribal Reserve',
    summary:
      'Scenic emerald hill range split by the Godavari River, famous for riverboat cruises from Rajahmundry and forested ecological trails.',
    historyNote:
      'Home to diverse indigenous tribal settlements and natural river corridors throughout regional history.',
    wikiSlug: 'Papikonda_National_Park',
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism',
    historyUrl: 'https://en.wikipedia.org/wiki/Papikonda_National_Park',
    historyLabel: 'Park Archive',
  },
];

export const GOVT_EVENTS: GovtEvent[] = [
  {
    id: 'visakha-utsav',
    name: 'Visakha Utsav ("Sea to Sky")',
    location: 'Visakhapatnam (RK Beach & City Venues)',
    season: 'Winter / Annual Mega Coastal Fest',
    category: 'Coastal & Mega Fest',
    organizer: 'AP Tourism Department & VMRDA',
    highlights: [
      'Kuchipudi classical & folk dance showcases and celebrity concerts',
      'Coastal food festival, handlooms, handicrafts, and drone shows',
      'Beach adventure & water sports across flagship coastal stretches',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Calendar',
  },
  {
    id: 'flamingo-festival',
    name: 'Flamingo Festival',
    location: 'Pulicat Lake & Nelapattu Bird Sanctuary (Tirupati Dist.)',
    season: 'January (3-Day Annual Edition)',
    category: 'Eco & Adventure',
    organizer: 'AP Tourism & Forest / Wildlife Departments',
    highlights: [
      'Guided ornithology & migratory flamingo spotting at Pulicat lagoon',
      'Wetland conservation exhibits, boating, and local cultural programs',
      'Student ecology competitions and eco-tourism stalls',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Portal',
  },
  {
    id: 'araku-utsav-balloon',
    name: 'Araku Hot Air Balloon & Chali Festival / Araku Utsav',
    location: 'Araku Valley (Alluri Sitarama Raju Dist.)',
    season: 'Winter (Nov – Jan)',
    category: 'Eco & Adventure',
    organizer: 'AP Tourism Department',
    highlights: [
      'International hot-air balloon flights, night glows & paramotoring',
      'Tribal culture celebration ("Jal-Jungle-Zameen"), Dhimsa dance & Araku coffee',
      'Swadesh Darshan 2.0 eco-heritage tours including Borra Caves',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Portal',
  },
  {
    id: 'amaravati-heritage-fests',
    name: 'Amaravati Literary, Music & Heritage Festivals',
    location: 'Amaravati & Vijayawada Cultural Venues',
    season: 'Annual Calendar Highlights',
    category: 'Heritage & Literary',
    organizer: 'AP Tourism & Dept of Language and Culture',
    highlights: [
      'Cultural dialogues, music fests, and Amaravati Buddhist heritage walks',
      'Spotlight on Krishna riverfront traditions and Satavahana history',
      'Integrated into AP’s district-wise Digital Tourism Events Calendar',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Calendar',
  },
  {
    id: 'lepakshi-utsav',
    name: 'Lepakshi Utsav',
    location: 'Lepakshi (Sri Sathya Sai / Anantapur Dist.)',
    season: 'Annual Heritage Festival',
    category: 'Heritage & Literary',
    organizer: 'AP Tourism & Cultural Departments',
    highlights: [
      'Celebrates Vijayanagara temple architecture, mural art, and sculptures',
      'Classical dance, folk performances, and traditional artisan showcases',
      'Guided heritage tours of Veerabhadra Temple & monolithic Nandi',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Portal',
  },
  {
    id: 'chandanotsavam-pancharamalu',
    name: 'Simhachalam Chandanotsavam & Karthika Pancharamalu',
    location: 'Simhachalam & Amaravati–Coastal Temple Circuit',
    season: 'April (Chandanotsavam) & Oct–Nov (Karthika Maasam)',
    category: 'Spiritual & Circuit',
    organizer: 'Endowments Dept & APTDC Tour Packages',
    highlights: [
      'Annual Chandanotsavam darshan at Simhachalam temple in Visakhapatnam',
      'APTDC special Karthika Maasam packages covering Amaravati’s Amareswara Swamy',
      'Guided heritage & pilgrim circuits across Andhra Pradesh',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'APTDC Packages',
  },
  {
    id: 'suryalanka-world-tourism',
    name: 'Suryalanka Beach Festival & World Tourism Day Awards',
    location: 'Suryalanka Beach (Bapatla) & University Hubs',
    season: 'September 27 & Seasonal Coastal Dates',
    category: 'Coastal & Mega Fest',
    organizer: 'AP Tourism Department',
    highlights: [
      'Beach sports, music concerts, and coastal culinary showcases at Suryalanka',
      'Annual State Tourism Awards and university youth campaigns on Sept 27',
      'Swarna Andhra tourism promotion initiatives',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Portal',
  },
  {
    id: 'ap-travel-mart',
    name: 'Andhra Pradesh Travel Mart',
    location: 'Visakhapatnam & Major State Hubs',
    season: 'Periodic Official Tourism Summit',
    category: 'Travel & Investment',
    organizer: 'AP Tourism & Hospitality Stakeholders',
    highlights: [
      'B2B platform connecting global tour operators, hoteliers, and investors',
      'Showcases coastal, Buddhist, spiritual, and eco-tourism investment circuits',
      'Supports Andhra Pradesh’s Swarna Andhra tourism growth roadmap',
    ],
    officialUrl: 'https://tourism.ap.gov.in/',
    officialLabel: 'AP Tourism Portal',
  },
];
