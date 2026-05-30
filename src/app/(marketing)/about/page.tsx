import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, CheckCircle, Building2, Shield } from "lucide-react";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, localBusinessSchema, breadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY, OFFICES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "About WENSBRIDGE — Real Estate Builder & Land Advisory",
  description:
    "Learn about WENSBRIDGE Pvt Ltd — our founding story, leadership team, registered offices, and approach to real estate advisory across Vasai, Mumbai, and Pune.",
  keywords: ["about WENSBRIDGE", "real estate advisory firm Mumbai", "land advisory Maharashtra", "MahaRERA developer"],
  canonical: "/about",
});

// TODO: REPLACE_WITH_REAL_DATA
const TEAM = [
  {
    name:       "Shri Manoj Shinde",
    role:       "Director",
    bio:        "Oversees plotted development projects and land acquisition advisory. Background in civil engineering and project management with 15+ years in Mumbai real estate.",
    // image:      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    // linkedin:   "#",
  },
  {
    name:       "Ms. Shabana Sayyad",
    role:       "Director",
    bio:        "Ms. Shabana Sayyad brings over 14 years of experience in property advisory and investment consulting, having held leadership roles at Square Yards, ANAROCK, and Betterhomes Dubai. She specialises in NRI advisory, cross-border investment structuring, and resale market strategy across the MMR and UAE corridors.",
    // image:      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80",
    // linkedin:   "#",    
  },
  {
    name:       "Shri Vikas Pandey",
    role:       "Executive Director",
    bio:        "Leads client advisory and transaction facilitation. Experienced in real estate finance and NRI property services, with a decade of experience in the Mumbai–Pune corridor.",
    // image:      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    // linkedin:   "#",
  },
  {
    name:       "Mr. Hassan Shaikh",
    role:       "CEO",
    bio:        "Guides overall strategy and operations. Brings extensive experience in real estate development, technology, and enterprise advisory — with prior engagements across Tata and Reliance group entities — focused on plotted layouts and land advisory in Maharashtra.",
    // image:      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    // linkedin:   "#",
  },
];

const VALUES = [
  { title: "Transparency",    description: "We disclose what we know and what we don't. Project risks, title gaps, and regulatory constraints are shared upfront." },
  { title: "Independence",    description: "Our advisory opinions are not influenced by developer relationships or brokerage income from sellers." },
  { title: "Diligence First", description: "No project reaches a buyer without thorough title verification and RERA registration. This is non-negotiable." },
  { title: "Measured Growth", description: "We grow at the pace of quality projects, not sales targets. This keeps our advisory standard consistent." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema(0)} />
      <JsonLd data={breadcrumbSchema([{ name: "About", href: "/about" }])} />

      <Hero
        headline="About WENSBRIDGE Pvt. Ltd."
        subheadline="A real estate builder, developer, and land advisory firm serving buyers, NRIs, and investors across the Mumbai–Pune corridor."
        imageSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80"
        imageAlt="Professional real estate advisory meeting — WENSBRIDGE team"
        variant="split"
        badge="Incorporated 2025 · Fort, Mumbai"
      />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      </div>

      {/* Company Story */}
      <section className="py-16 lg:py-24" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">
                Our Story
              </div>
              <h2 id="story-heading" className="font-display font-bold text-3xl text-primary mb-6">
                Founded on the Premise That Advisory Should Be Independent
              </h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed">
                <p>
                  WENSBRIDGE Pvt Ltd was incorporated in Mumbai in 2025 with a clear focus: to
                  provide real estate buyers and investors in Maharashtra with advisory that prioritises
                  their interest — not the developer&apos;s or the broker&apos;s.
                </p>
                <p>
                  The firm operates across three services: developing and marketing RERA-registered
                  plotted layouts, advising clients on land acquisition and due diligence, and
                  facilitating property transactions with structured documentation support.
                </p>
                <p>
                  Our primary geographies are Vasai-Virar (where affordable land with improving
                  infrastructure presents genuine long-term value), Mumbai&apos;s western suburbs
                  (for society redevelopment and NRI advisory), and Pune&apos;s western IT corridor
                  (for plotted and residential investments).
                </p>
                <p>
                  All projects will be registered with MahaRERA before any marketing or sales
                  activity commences, in full compliance with applicable real estate regulations
                  in Maharashtra. Our clients include first-time homebuyers, NRIs
                  seeking to invest in India, and family offices evaluating land parcels.
                </p>
                <p>
                  WENSBRIDGE operates in association with <strong>Wens Force International Pvt Ltd</strong>,
                  which leads our society redevelopment advisory practice — bringing structured
                  documentation, SRA/MHADA process expertise, and institutional-grade governance
                  support to housing society committees across Mumbai&apos;s western suburbs.
                </p>
              </div>
            </div>

            {/* Mission / Vision / Values */}
            <div className="space-y-6">
              {[
                {
                  label: "Mission",
                  text:  "To make land and property ownership in Maharashtra accessible, transparent, and legally sound — for every buyer, regardless of their familiarity with real estate processes.",
                },
                {
                  label: "Vision",
                  text:  "To be the most credible real estate advisory practice in the Vasai–Mumbai–Pune corridor, measured by client outcomes — not transaction volume.",
                },
              ].map(({ label, text }) => (
                <div key={label} className="bg-neutral-50 rounded-xl p-6 border border-neutral-200">
                  <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">
                    {label}
                  </div>
                  <p className="text-neutral-700 leading-relaxed">{text}</p>
                </div>
              ))}

              <div className="bg-primary rounded-xl p-6">
                <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">
                  Values
                </div>
                <ul className="space-y-3">
                  {VALUES.map(({ title, description }) => (
                    <li key={title} className="flex gap-3">
                      <CheckCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-white text-sm">{title} — </span>
                        <span className="text-white/70 text-sm">{description}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 lg:py-20 bg-neutral-50" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">
              Team
            </div>
            <h2 id="team-heading" className="font-display font-bold text-3xl text-primary mb-3">
              Leadership Team
            </h2>
            {/* <p className="text-neutral-600">
              Placeholder bios — replace with actual leadership profiles, credentials, and LinkedIn URLs before launch.
            </p> */}
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:shadow-[var(--shadow-card-hover)] transition-shadow"
              >
                {/* <div className="relative h-56 bg-neutral-100">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role} at WENSBRIDGE`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div> */}
                <div className="p-5">
                  <div className="text-xs font-semibold text-accent mb-1">{member.role}</div>
                  <h3 className="font-display font-bold text-lg text-primary mb-2">{member.name}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">{member.bio}</p>
                  {/* <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                    LinkedIn Profile
                  </a> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-16 lg:py-20 bg-white" aria-labelledby="offices-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="max-w-2xl mb-12">
            <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">
              Offices
            </div>
            <h2 id="offices-heading" className="font-display font-bold text-3xl text-primary mb-3">
              Where to Find Us
            </h2>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OFFICES.map((office) => (
              <div
                key={office.label}
                className="bg-neutral-50 rounded-xl border border-neutral-200 p-6"
              >
                <div className="flex items-start gap-3 mb-4">
                  <Building2 className="w-5 h-5 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold text-primary">{office.label}</h3>
                    <div className="flex items-start gap-1.5 text-sm text-neutral-600 mt-1">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-neutral-400" aria-hidden="true" />
                      <address className="not-italic">{office.address}</address>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t border-neutral-200">
                  <a
                    href={`tel:${office.phone}`}
                    className="flex items-center gap-2 text-sm text-neutral-600 hover:text-primary transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                    {office.phone}
                  </a>
                  <a
                    href={`mailto:${office.email}`}
                    className="flex items-center gap-2 text-sm text-neutral-600 hover:text-primary transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                    {office.email}
                  </a>
                  <p className="text-xs text-neutral-500 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
                    {office.hours}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      <CTASection
        headline="Have Questions About Our Work?"
        subheadline="We're happy to walk you through our process, current projects, or advisory services. No sales pitch — just a conversation."
        primaryCta={{ label: "Get in Touch", href: "/contact" }}
        variant="neutral"
      />
    </>
  );
}
