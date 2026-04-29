// TODO: REPLACE_WITH_REAL_DATA — all placeholder values below

export const COMPANY = {
  name: "WENSBRIDGE PRIVATE LIMITED",
  shortName: "WENSBRIDGE",
  tagline: "Building Trust. Developing Land. Delivering Value.",
  description:
    "WENSBRIDGE PRIVATE LIMITED is a real estate builder, developer, and land advisory firm operating across Vasai, Mumbai, and Pune — helping HNI buyers, NRIs, and investors make well-informed property decisions.",
  // cin: "U70100MH2024PTC000000",   // TODO: REPLACE_WITH_REAL_CIN
  // gstin: "27AABCW0000A1Z0",        // TODO: REPLACE_WITH_REAL_GSTIN
  // mahaRera: "P51700000000",        // TODO: REPLACE_WITH_REAL_MAHARERA_NO
  // credai: "CREDAI-MCHI Member",
  yearFounded: 2019,
  citiesServed: ["Vasai", "Mumbai", "Pune"],
  email: "contact@wensbridge.com",
  contactEmail: "contact@wensbridge.com",
  phone: "+91 7217210054",     
  whatsapp: "+91 7217210054",  
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://wensbridge.com",
} as const;

export const OFFICES = [
  {
    label: "Registered Office",
    address: "Office No. 89, Level 2/1, 2nd Floor, Empire Building, Dr Dadabhai Naoroji Rd, opposite Chhatrapati Shivaji Maharaj Terminus, Azad Maidan, Fort, Mumbai, Maharashtra 400001",
    city: "Mumbai",
    mapUrl: "https://maps.google.com/?q=Mumbai+Maharashtra", // TODO: REPLACE_WITH_REAL_MAP_URL
    lat: 18.9338,
    lng: 72.8353,
    phone: COMPANY.phone,
    email: COMPANY.email,
    hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  },
  {
    label: "Proposed Site Office — Vasai",
    address: "Office No. 001 & 002, Ground Floor, The Unity Mall (Formerly Dattani Mall) Papdi Vasai Station Road, Vasai West, Palghar – 401207, Maharashtra",
    city: "Vasai",
    mapUrl: "https://maps.google.com/?q=Vasai+Maharashtra", // TODO: REPLACE_WITH_REAL_MAP_URL
    lat: 19.3680,
    lng: 72.8347,
    phone: COMPANY.phone,
    email: COMPANY.email,
    hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  },
] as const;

export const SOCIAL_LINKS = {
  linkedin: "https://linkedin.com/company/wensbridge", // TODO: REPLACE_WITH_REAL_URL
  instagram: "https://instagram.com/wensbridge",       // TODO: REPLACE_WITH_REAL_URL
  youtube: "https://youtube.com/@wensbridge",          // TODO: REPLACE_WITH_REAL_URL
  twitter: "https://twitter.com/wensbridge",           // TODO: REPLACE_WITH_REAL_URL
} as const;

export const NAV_LINKS = [
  { label: "Home",       href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Plotted Developments",   href: "/services/plotted-developments" },
      { label: "Land Advisory",          href: "/services/land-advisory" },
      { label: "Title Diligence",        href: "/services/title-diligence" },
      { label: "NRI Property Services",  href: "/services/nri-property-services" },
      { label: "Society Redevelopment",  href: "/services/society-redevelopment" },
    ],
  },
  { label: "Projects",   href: "/projects" },
  { label: "Locations",  href: "/locations" },
  { label: "About",      href: "/about" },
  { label: "Insights",   href: "/insights" },
  { label: "Contact",    href: "/contact" },
] as const;

export const FOOTER_LINKS = {
  services: [
    { label: "Plotted Developments",   href: "/services/plotted-developments" },
    { label: "Land Advisory",          href: "/services/land-advisory" },
    { label: "Title Diligence",        href: "/services/title-diligence" },
    { label: "NRI Property Services",  href: "/services/nri-property-services" },
    { label: "Society Redevelopment",  href: "/services/society-redevelopment" },
  ],
  company: [
    { label: "About Us",   href: "/about" },
    { label: "Projects",   href: "/projects" },
    { label: "Locations",  href: "/locations" },
    { label: "Insights",   href: "/insights" },
    { label: "Careers",    href: "/careers" },
    { label: "Contact",    href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy",  href: "/privacy-policy" },
    { label: "Terms of Use",    href: "/terms-of-use" },
    { label: "Disclaimer",      href: "/disclaimer" },
    { label: "Cookie Policy",   href: "/cookie-policy" },
  ],
} as const;

export const PROJECT_STATUSES = ["Ongoing", "Upcoming", "Delivered"] as const;
export const PROJECT_TYPES    = ["Plotted", "Residential", "Commercial"] as const;
export const PROJECT_CITIES   = ["Vasai", "Mumbai", "Pune"] as const;

export const SERVICE_SLUGS = [
  "plotted-developments",
  "land-advisory",
  "title-diligence",
  "nri-property-services",
  "society-redevelopment",
] as const;

export const LOCATION_SLUGS = ["vasai", "mumbai", "pune"] as const;

export const INSIGHT_CATEGORIES = [
  "Investment Guides",
  "Market Reports",
  "Legal & Compliance",
  "Buyer's Tips",
] as const;
