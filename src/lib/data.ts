// TODO: REPLACE_WITH_REAL_DATA — all project, insight, and location data below is placeholder

import type { Project, Insight, Location, Service } from "./types";

/* ── Projects ────────────────────────────────────────────────────── */
export const PROJECTS: Project[] = [
  {
    slug:           "wensbridge-meadows-vasai",
    title:          "Wensbridge Meadows",
    location:       "Vasai West, Palghar",
    city:           "Vasai",
    type:           "Plotted",
    status:         "Upcoming",
    reraNo:         "P51700000001", // TODO: REPLACE_WITH_REAL_RERA_NO
    heroImage:      "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1400&q=80",
    thumbnailImage: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=800&q=80",
    tagline:        "Premium plotted development — Vasai West, Coming 2026",
    description:
      "Wensbridge Meadows is a thoughtfully planned plotted development located in the emerging residential corridor of Vasai West. The project offers NA-converted residential plots with clear title, wide internal roads, and essential infrastructure — designed for those who value ownership of land with long-term capital appreciation potential.",
    priceRange:     "₹ 45 – 80 Lakh (plot size dependent; RERA-registered pricing applies)",
    area:           "1,200 – 2,400 sq ft per plot",
    totalUnits:     48,
    possession:     "Q3 2026",
    amenities: [
      { icon: "road", label: "12 ft Internal Roads" },
      { icon: "zap",  label: "Underground Electricity" },
      { icon: "droplets", label: "Piped Water Supply" },
      { icon: "trees",   label: "Landscaped Green Zones" },
      { icon: "shield",  label: "Boundary Wall & Gate" },
      { icon: "map-pin", label: "Clear NA Conversion" },
    ],
    specs: [
      { label: "Total Plots",     value: "48" },
      { label: "Plot Sizes",      value: "1,200 – 2,400 sq ft" },
      { label: "Total Area",      value: "Approx. 2.5 Acres" },
      { label: "Road Width",      value: "12 ft (internal), 30 ft (approach)" },
      // { label: "RERA No.",        value: "P51700000001" },
      { label: "NA Conversion",   value: "Done" },
    ],
    landmarks: [
      "Vasai Railway Station – 4 km",
      "National Highway 8 – 2 km",
      "Vasai Fort – 6 km",
      "Proposed Metro Station – 5 km",
      "D-Mart Vasai – 3 km",
    ],
    publishedAt: "2025-01-15",
    updatedAt:   "2025-06-01",
  },
  {
    slug:           "wensbridge-heights-virar",
    title:          "Wensbridge Heights",
    location:       "Virar West, Palghar",
    city:           "Vasai",
    type:           "Residential",
    status:         "Upcoming",
    reraNo:         "P51700000002", // TODO: REPLACE_WITH_REAL_RERA_NO
    heroImage:      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&q=80",
    thumbnailImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    tagline:        "1 & 2 BHK residences — Virar West, Coming 2026",
    description:
      "Wensbridge Heights brings compact, well-designed 1 & 2 BHK apartments to the growing Virar West corridor. With proximity to the railway station and the expanding social infrastructure of Virar, this project is designed for first-time homebuyers and working professionals seeking ownership in a connected, affordable location.",
    priceRange:     "₹ 35 – 65 Lakh (configuration dependent; RERA-registered pricing applies)",
    area:           "400 – 750 sq ft (carpet area)",
    totalUnits:     64,
    possession:     "Q4 2026",
    amenities: [
      { icon: "dumbbell",  label: "Gymnasium" },
      { icon: "waves",     label: "Children's Play Area" },
      { icon: "car",       label: "Covered Parking" },
      { icon: "shield",    label: "24×7 Security" },
      { icon: "zap",       label: "Power Backup (Common Areas)" },
      { icon: "building2", label: "Vastu-Compliant Layout" },
    ],
    specs: [
      { label: "Total Units",     value: "64" },
      { label: "Configurations",  value: "1 BHK & 2 BHK" },
      { label: "Carpet Area",     value: "400 – 750 sq ft" },
      { label: "Total Floors",    value: "G+6" },
      // { label: "RERA No.",        value: "P51700000002" },
      { label: "Possession",      value: "Q4 2026" },
    ],
    landmarks: [
      "Virar Railway Station – 1.2 km",
      "Global City Virar – 3 km",
      "Arnala Beach – 8 km",
      "Proposed Metro Depot – 4 km",
      "Evershine City Mall – 2.5 km",
    ],
    publishedAt: "2025-03-01",
    updatedAt:   "2025-06-15",
  },
  {
    slug:           "wensbridge-greens-pune",
    title:          "Wensbridge Greens",
    location:       "Hinjewadi Phase II, Pune",
    city:           "Pune",
    type:           "Plotted",
    status:         "Upcoming",
    reraNo:         "P52100000001", // TODO: REPLACE_WITH_REAL_RERA_NO
    heroImage:      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1400&q=80",
    thumbnailImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    tagline:        "NA plots near Hinjewadi IT Hub — Coming 2026",
    description:
      "Wensbridge Greens is a gated plotted development in the vicinity of Hinjewadi Phase II — Pune's premier IT and commercial district. The project offers investment-grade residential plots for professionals and investors seeking land ownership close to one of India's fastest-growing employment corridors.",
    priceRange:     "₹ 60 – 1.2 Crore (plot size dependent; RERA-registered pricing applies)",
    area:           "1,500 – 3,000 sq ft per plot",
    totalUnits:     36,
    possession:     "Q2 2026",
    amenities: [
      { icon: "road",     label: "24 ft Internal Roads" },
      { icon: "trees",    label: "Central Green Park" },
      { icon: "shield",   label: "Perimeter Wall & CCTV" },
      { icon: "zap",      label: "Underground Utilities" },
      { icon: "droplets", label: "Sewage Treatment Plant" },
      { icon: "map-pin",  label: "Gated Community" },
    ],
    specs: [
      { label: "Total Plots",   value: "36" },
      { label: "Plot Sizes",    value: "1,500 – 3,000 sq ft" },
      { label: "Total Area",    value: "Approx. 3 Acres" },
      { label: "Road Width",    value: "24 ft (internal)" },
      // { label: "RERA No.",      value: "P52100000001" },
      { label: "NA Conversion", value: "In Process" },
    ],
    landmarks: [
      "Hinjewadi IT Park – 2 km",
      "Pune International Airport – 22 km",
      "Wakad Bus Stand – 4 km",
      "Westend Mall Aundh – 9 km",
      "Proposed Metro Station – 3 km",
    ],
    publishedAt: "2025-04-10",
    updatedAt:   "2025-07-01",
  },
];

/* ── Insights ────────────────────────────────────────────────────── */
export const INSIGHTS: Insight[] = [
  {
    slug:        "understanding-maharera-plotted-developments",
    title:       "Understanding MahaRERA for Plotted Developments: What Every Buyer Must Know",
    excerpt:
      "MahaRERA registration is mandatory for plotted developments exceeding 500 sq mt of land or more than 8 plots. Here's what it means for buyers and how to verify a project's compliance before you invest.",
    category:    "Legal & Compliance",
    coverImage:  "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200&q=80",
    author: {
      name:   "Wensbridge Advisory Team",
      role:   "Legal & Compliance",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    },
    publishedAt: "2025-05-12",
    updatedAt:   "2025-06-01",
    readingTime: "7 min read",
    tags:        ["MahaRERA", "Legal", "Plotted Developments", "Buyer Guide"],
  },
  {
    slug:        "vasai-virar-real-estate-market-2025",
    title:       "Vasai-Virar Real Estate Market: Infrastructure Drivers and Outlook for 2025–27",
    excerpt:
      "The Vasai-Virar Municipal Corporation area is witnessing significant infrastructure activity — from the Virar-Alibaug Multimodal Corridor to metro extensions. We examine how these projects are reshaping land values and what buyers should watch.",
    category:    "Market Reports",
    coverImage:  "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    author: {
      name:   "Wensbridge Research Desk",
      role:   "Market Research",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&q=80",
    },
    publishedAt: "2025-04-18",
    updatedAt:   "2025-05-20",
    readingTime: "10 min read",
    tags:        ["Vasai", "Virar", "Market Report", "Infrastructure", "Real Estate"],
  },
  {
    slug:        "nri-property-purchase-india-guide",
    title:       "NRI Guide to Buying Property in India: FEMA Rules, Repatriation, and RERA",
    excerpt:
      "Non-Resident Indians can purchase residential and commercial property in India under FEMA guidelines. This guide covers permissible property types, funding rules, tax implications, and how to verify a project through MahaRERA before committing.",
    category:    "Legal & Compliance",
    coverImage:  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80",
    author: {
      name:   "Wensbridge Advisory Team",
      role:   "NRI Services",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    },
    publishedAt: "2025-03-25",
    updatedAt:   "2025-04-10",
    readingTime: "12 min read",
    tags:        ["NRI", "FEMA", "RERA", "Property Purchase", "Legal"],
  },
  {
    slug:        "land-title-diligence-checklist",
    title:       "Land Title Diligence in Maharashtra: A 12-Point Checklist Before You Buy",
    excerpt:
      "Purchasing land in Maharashtra without proper title diligence can expose buyers to litigation, encumbrances, and disputes. Here is a structured checklist of documents and verifications that every buyer should complete before signing.",
    category:    "Buyer's Tips",
    coverImage:  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
    author: {
      name:   "Wensbridge Advisory Team",
      role:   "Due Diligence",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80",
    },
    publishedAt: "2025-02-14",
    updatedAt:   "2025-03-01",
    readingTime: "9 min read",
    tags:        ["Title Diligence", "Legal", "Land Purchase", "Maharashtra"],
  },
  {
    slug:        "hinjewadi-pune-real-estate-outlook",
    title:       "Hinjewadi and the Western Pune Corridor: Why Land Values Are Rising",
    excerpt:
      "Hinjewadi Phase I, II, and III have anchored Pune's IT economy for over two decades. With Metro Line 3 approaching completion and Ring Road development accelerating, the western Pune micro-market is at an inflection point. Here's what the data shows.",
    category:    "Investment Guides",
    coverImage:  "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80",
    author: {
      name:   "Wensbridge Research Desk",
      role:   "Market Research",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&q=80",
    },
    publishedAt: "2025-01-30",
    updatedAt:   "2025-02-15",
    readingTime: "8 min read",
    tags:        ["Pune", "Hinjewadi", "Investment", "Real Estate"],
  },
];

/* ── Locations ───────────────────────────────────────────────────── */
export const LOCATIONS: Location[] = [
  {
    slug:        "vasai",
    name:        "Vasai",
    tagline:     "Emerging plots and residential projects across Vasai West, Virar, Naigaon, and Nalasopara",
    description:
      "Vasai, part of the Vasai-Virar Municipal Corporation, is one of Mumbai Metropolitan Region's fastest-growing micro-markets. With affordable land prices compared to the city, improving infrastructure, and direct rail connectivity, Vasai offers compelling value for both end-users and long-term land investors.",
    heroImage:   "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80",
    mapUrl:      "https://maps.google.com/?q=Vasai,Maharashtra",
    highlights: [
      { icon: "train",    title: "Rail Connectivity", value: "Western Railway — Mumbai to Virar in 60 min" },
      { icon: "road",     title: "Highways",          value: "NH-8 & Virar-Alibaug Multimodal Corridor" },
      { icon: "trending-up", title: "Price Growth",   value: "Avg. 8–12% YoY (select micro-markets)" },
      { icon: "building2",  title: "Zoning",          value: "Mix of NA residential and agricultural" },
    ],
    areas: ["Vasai West", "Vasai East", "Virar West", "Virar East", "Naigaon", "Nalasopara"],
  },
  {
    slug:        "mumbai",
    name:        "Mumbai",
    tagline:     "Land advisory and transaction services across Mumbai's western suburbs and business districts",
    description:
      "Mumbai remains India's premier real estate destination — from commercial land in the Fort district to residential projects in the western suburbs. Wensbridge's Mumbai operations focus on advisory services, land transactions, and society redevelopment in established and emerging micro-markets.",
    heroImage:   "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=1400&q=80",
    mapUrl:      "https://maps.google.com/?q=Mumbai,Maharashtra",
    highlights: [
      { icon: "metro",    title: "Metro Network",   value: "Multiple active and under-construction metro lines" },
      { icon: "building", title: "Business Hubs",   value: "BKC, Nariman Point, Lower Parel, Andheri" },
      { icon: "anchor",   title: "Port & Infra",    value: "JNPT expansion, Trans-Harbour Link operational" },
      { icon: "home",     title: "Redevelopment",   value: "Active SRA and MHADA society pipeline" },
    ],
    areas: ["Fort", "Bandra", "Andheri", "Borivali", "Dahisar", "Goregaon"],
  },
  {
    slug:        "pune",
    name:        "Pune",
    tagline:     "Plotted developments and investment advisory near Hinjewadi, Wakad, Kharadi, and Baner",
    description:
      "Pune's real estate market has been driven by IT/ITES employment, strong educational institutions, and improving civic infrastructure. The western Pune corridor — spanning Hinjewadi, Wakad, Baner, and Aundh — continues to attract both end-users and investors seeking long-term capital appreciation in a professionally planned urban environment.",
    heroImage:   "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1400&q=80",
    mapUrl:      "https://maps.google.com/?q=Pune,Maharashtra",
    highlights: [
      { icon: "cpu",      title: "IT Employment",   value: "2M+ IT/ITES professionals; Hinjewadi, Kharadi, Magarpatta" },
      { icon: "train",    title: "Metro Line 3",    value: "Hinjewadi – Shivajinagar, completion expected 2025–26" },
      { icon: "road",     title: "Ring Road",       value: "Pune Ring Road Phase I under construction" },
      { icon: "trending-up", title: "Price Growth", value: "Avg. 10–15% YoY in western corridor (2023–25)" },
    ],
    areas: ["Hinjewadi", "Wakad", "Baner", "Kharadi", "Aundh", "Bavdhan"],
  },
];

/* ── Services ────────────────────────────────────────────────────── */
export const SERVICES: Service[] = [
  {
    slug:        "plotted-developments",
    title:       "Plotted Developments",
    tagline:     "NA-converted residential plots with clear title, planned infrastructure, and MahaRERA registration",
    description:
      "We develop and market RERA-registered plotted layouts across Vasai, Virar, and Pune's emerging corridors. Every project undergoes thorough title diligence before launch, ensuring buyers receive clear, encumbrance-free land ownership with documented approvals.",
    heroImage:   "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1400&q=80",
    icon:        "map",
    steps: [
      { step: 1, title: "Land Identification", description: "We identify strategic parcels in high-growth corridors through our land advisory network." },
      { step: 2, title: "Title & Legal Due Diligence", description: "Thorough document verification including 7/12 extracts, NA orders, encumbrance certificates, and mutation records." },
      { step: 3, title: "Approvals & RERA Registration", description: "Layout approvals from the competent authority followed by MahaRERA registration before any marketing commences." },
      { step: 4, title: "Infrastructure Development", description: "Roads, utilities, boundary walls, and green areas developed as per approved plans and RERA commitments." },
      { step: 5, title: "Handover", description: "Individual sale deeds executed and plots handed over with full documentation within committed timelines." },
    ],
    deliverables: [
      "MahaRERA registered project certificate",
      "NA conversion order (7/12 extract showing NA zone)",
      "Layout approval from competent authority",
      "Encumbrance-free title (verified by empanelled advocate)",
      "Individual sale deed with stamp duty and registration",
      "Possession letter with plot demarcation report",
    ],
    faqs: [
      { question: "Is MahaRERA registration mandatory for plotted developments?", answer: "Yes. Under the Real Estate (Regulation and Development) Act 2016, any plotted development exceeding 500 sq mt of land area or comprising more than 8 plots must be registered with MahaRERA before marketing or sale. All Wensbridge plotted projects are registered accordingly." },
      { question: "What is NA conversion and why does it matter?", answer: "NA (Non-Agricultural) conversion is a statutory order from the revenue department that converts agricultural land to a non-agricultural residential or commercial use. Buying agricultural land without NA conversion for residential purposes is legally problematic. Wensbridge's plotted projects have completed or are in the process of completing NA conversion before plot sales commence." },
      { question: "Can NRIs purchase plotted land in India?", answer: "Yes. Non-Resident Indians (holding Indian passport) can purchase residential plotted land in India under FEMA guidelines. Persons of Indian Origin (PIO/OCI) may also purchase with certain conditions. Agricultural land, plantation properties, and farmhouses have separate restrictions. We recommend consulting a FEMA-compliant attorney for individual circumstances." },
    ],
  },
  {
    slug:        "land-advisory",
    title:       "Land Advisory",
    tagline:     "Independent land acquisition, valuation, and strategic advisory for buyers, developers, and institutions",
    description:
      "Our land advisory practice helps clients identify, evaluate, and acquire land parcels in Maharashtra with full awareness of title status, development potential, regulatory constraints, and realistic market value. We work on an advisory retainer basis — our recommendations are objective and uninfluenced by transaction commissions.",
    heroImage:   "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80",
    icon:        "compass",
    steps: [
      { step: 1, title: "Requirement Scoping", description: "We understand your land requirements — location, area, budget, intended use, and timeline." },
      { step: 2, title: "Market Survey", description: "Identification of suitable parcels through our network of landowners, revenue agents, and local contacts." },
      { step: 3, title: "Preliminary Due Diligence", description: "Revenue record verification (7/12, 8A), zone check, encumbrance status, and development potential assessment." },
      { step: 4, title: "Valuation & Negotiation Support", description: "Independent valuation based on ready reckoner, comparable transactions, and market conditions — followed by negotiation support." },
      { step: 5, title: "Transaction Closure", description: "Support through agreement to sale, stamp duty computation, registration, and post-registration mutation." },
    ],
    deliverables: [
      "Land identification report with shortlisted options",
      "Preliminary title opinion (from empanelled advocate)",
      "Independent valuation report",
      "Development potential assessment",
      "Regulatory compliance checklist",
      "Transaction support through registration",
    ],
    faqs: [
      { question: "Do you work with individual buyers or only developers?", answer: "We work with individual HNI buyers, NRIs, family offices, and institutional clients. The scope of advisory is calibrated to the client's requirements and budget." },
      { question: "How do you charge for land advisory?", answer: "Our advisory engagements are structured on a fixed retainer or success-fee basis depending on the nature and scope of work. This is discussed transparently at the outset — we do not charge hidden commissions from sellers." },
    ],
  },
  {
    slug:        "title-diligence",
    title:       "Title Diligence",
    tagline:     "Structured legal and revenue record verification for land and property transactions in Maharashtra",
    description:
      "Property transactions in Maharashtra require verification of multiple layers of records — revenue extracts, mutation entries, court orders, society NOCs, and local body approvals. Our title diligence service provides a structured report covering each of these dimensions, prepared in coordination with empanelled advocates.",
    heroImage:   "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1400&q=80",
    icon:        "file-check",
    steps: [
      { step: 1, title: "Document Collection", description: "Comprehensive collection of all relevant revenue and ownership documents from the seller/landowner." },
      { step: 2, title: "Revenue Record Verification", description: "Verification of 7/12 extract, 8A, property card, mutation register, and urban land ceiling records." },
      { step: 3, title: "Encumbrance Search", description: "Search of mortgages, charges, liens, court attachments, and government acquisition notices for a 30-year period." },
      { step: 4, title: "Regulatory Compliance Check", description: "Verification of NA conversion, zone, building permissions, RERA registration, and local body approvals." },
      { step: 5, title: "Diligence Report", description: "Comprehensive title diligence report with opinion on marketability of title and identified risk factors." },
    ],
    deliverables: [
      "30-year title trace report",
      "Revenue record verification summary",
      "Encumbrance certificate interpretation",
      "Zone and regulatory compliance note",
      "Title opinion from empanelled advocate",
      "List of documents required for clean transaction",
    ],
    faqs: [
      { question: "How long does title diligence typically take?", answer: "Standard title diligence for a single land parcel takes 10–15 working days. Complex parcels with litigation history or incomplete records may take longer. We will set expectations at the outset." },
      { question: "Do I need separate legal representation?", answer: "Our title diligence reports are prepared in coordination with empanelled advocates, but we recommend that buyers independently engage their own attorney for transaction execution and advice specific to their situation." },
    ],
  },
  {
    slug:        "nri-property-services",
    title:       "NRI Property Services",
    tagline:     "End-to-end property acquisition, management, and advisory for Non-Resident Indians",
    description:
      "Buying property in India as an NRI involves navigating FEMA regulations, POA requirements, tax implications (TDS on property purchase from NRI), and the challenge of managing assets remotely. Our NRI services practice provides structured support from property search through acquisition, rental management, and eventual sale.",
    heroImage:   "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&q=80",
    icon:        "globe",
    steps: [
      { step: 1, title: "FEMA & Eligibility Assessment", description: "Review of NRI/PIO/OCI status and applicable FEMA rules for the intended property type." },
      { step: 2, title: "Property Search & Shortlisting", description: "Curated property options based on requirements, budget, and location preferences." },
      { step: 3, title: "Due Diligence & RERA Verification", description: "Title verification, RERA registration check, and developer credibility assessment." },
      { step: 4, title: "POA & Transaction Support", description: "Assistance with Power of Attorney drafting, NRO/NRE payment routing, TDS compliance, and registration." },
      { step: 5, title: "Post-Acquisition Services", description: "Property management, rental management, utility transfers, and society registration support." },
    ],
    deliverables: [
      "FEMA eligibility note for intended purchase",
      "Curated property shortlist with due diligence summary",
      "POA drafting guidance (with empanelled advocate)",
      "TDS compliance checklist (Section 195)",
      "NRO/NRE fund transfer advisory",
      "Post-purchase property management coordination",
    ],
    faqs: [
      { question: "Can OCI cardholders buy property in India?", answer: "OCI (Overseas Citizen of India) cardholders can purchase immovable property in India on par with NRIs, except for agricultural land, plantation property, and farmhouses, which require prior RBI approval. They can freely purchase residential and commercial property." },
      { question: "What is the TDS rate when buying property from an NRI?", answer: "When an Indian resident buys property from an NRI, TDS under Section 195 is applicable on the total sale consideration (not just the gain) at 20% for long-term capital gains or 30% for short-term, subject to DTAA benefits. The buyer is responsible for deducting and depositing TDS. We strongly recommend consulting a chartered accountant for transaction-specific advice." },
    ],
  },
  {
    slug:        "society-redevelopment",
    title:       "Society Redevelopment",
    tagline:     "Advisory and facilitation services for housing society redevelopment under Maharashtra's redevelopment frameworks",
    description:
      "Ageing housing societies in Mumbai's western suburbs and beyond are candidates for redevelopment under Maharashtra's SRA scheme, self-redevelopment model, or open market developer engagement. Wensbridge provides advisory support to societies through the developer selection, negotiation, and documentation phases.",
    heroImage:   "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80",
    icon:        "building",
    steps: [
      { step: 1, title: "Feasibility Assessment", description: "Assessment of the society's plot area, FSI entitlement, current built-up area, and redevelopment potential." },
      { step: 2, title: "Member Consensus Building", description: "Support in facilitating member meetings, resolving queries, and building the required majority consent (typically 75%+ under MCS Act)." },
      { step: 3, title: "Developer Shortlisting", description: "Preparation of Expression of Interest (EOI), evaluation of developer credentials, and shortlisting." },
      { step: 4, title: "Negotiation Support", description: "Support in negotiating corpus, rent during construction, area entitlement, and timeline commitments." },
      { step: 5, title: "Documentation Advisory", description: "Review of development agreement, GPA, and undertaking with society's empanelled advocate." },
    ],
    deliverables: [
      "Redevelopment feasibility report",
      "EOI document for developer selection",
      "Developer evaluation matrix",
      "Negotiation support and term sheet review",
      "Documentation review checklist",
      "Timeline and handover milestone framework",
    ],
    faqs: [
      { question: "What percentage of society members need to agree for redevelopment?", answer: "Under the Maharashtra Co-operative Societies Act, redevelopment requires consent of at least 75% of society members for the process to proceed. Achieving and documenting this consent correctly is a critical early step." },
      { question: "Do you assist with self-redevelopment societies?", answer: "Yes. The self-redevelopment model — where the society itself acts as the developer through a bank loan — has become increasingly viable after recent policy changes. We assist societies in structuring the financial model, obtaining RERA registration, and managing the process." },
    ],
  },
];
