import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Train, Road, TrendingUp, Building2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, localBusinessSchema, faqSchema } from "@/lib/schema";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LOCATIONS, PROJECTS } from "@/lib/data";
import { LOCATION_SLUGS } from "@/lib/constants";

export function generateStaticParams() {
  return LOCATION_SLUGS.map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const location = LOCATIONS.find((l) => l.slug === slug);
  if (!location) return {};

  const keywordMap: Record<string, string[]> = {
    vasai:  ["real estate builders in Vasai", "plotted development Vasai Virar", "land for sale Vasai West", "NA plots Vasai Palghar", "land advisory Vasai"],
    mumbai: ["property developers Mumbai", "NRI property services Mumbai", "society redevelopment Mumbai", "land advisory Mumbai"],
    pune:   ["real estate investment Pune", "plots near Hinjewadi", "plotted development Wakad Baner", "land for sale Pune"],
  };

  return buildMetadata({
    title:       `Real Estate in ${location.name} — ${location.tagline}`,
    description: location.description.slice(0, 158),
    keywords:    keywordMap[slug] ?? [],
    canonical:   `/locations/${slug}`,
  });
}

const LOCATION_FAQS: Record<string, Array<{ question: string; answer: string }>> = {
  vasai: [
    { question: "Is it safe to buy NA plots in Vasai?", answer: "NA (Non-Agricultural) converted plots in Vasai, when purchased from a MahaRERA-registered project with clear title, are a legally sound purchase. The key diligence steps are: verifying the NA conversion order (7/12 extract showing residential/NA zone), confirming RERA registration, and checking for encumbrances. We recommend engaging an independent advocate for title verification before purchase." },
    { question: "How far is Vasai from Mumbai?", answer: "Vasai is approximately 55–60 km from Mumbai's city centre (Fort/CST). By Western Railway, the journey from Vasai Road to Churchgate takes approximately 60–75 minutes during off-peak hours. The Virar-Alibaug Multimodal Corridor, when completed, is expected to further improve connectivity in the region." },
    { question: "Are there upcoming infrastructure projects in Vasai-Virar?", answer: "The Virar-Alibaug Multimodal Corridor is a major ongoing infrastructure project that passes through the region. Additionally, metro extensions toward Virar, highway upgrades, and the RVNL rail line are at various stages. We recommend independently verifying project timelines through official government sources as these are subject to change." },
  ],
  mumbai: [
    { question: "What types of real estate does Wensbridge handle in Mumbai?", answer: "In Mumbai, our services focus on: advisory for NRI property acquisitions in the western suburbs, facilitation of society redevelopment engagements, and land transactions in established business districts. We do not market speculative or unregistered properties." },
    { question: "Can NRIs purchase property in Mumbai without being present?", answer: "Yes. Under FEMA, NRIs holding Indian passports can purchase immovable property in India. With a properly executed Power of Attorney (POA), the purchase and registration can be completed without the NRI being physically present. We assist in coordinating the POA process with empanelled advocates — however, each situation is unique and we recommend legal consultation specific to your circumstances." },
  ],
  pune: [
    { question: "Why is Hinjewadi considered a prime real estate investment location?", answer: "Hinjewadi houses one of India's largest IT park complexes, employing hundreds of thousands of professionals. This creates sustained rental and resale demand for residential properties in the vicinity. Metro Line 3 (Hinjewadi – Shivajinagar), when fully operational, is expected to significantly improve connectivity and potentially influence land values in peripheral areas. Past performance of any micro-market does not guarantee future returns." },
    { question: "What is the typical price range for NA plots near Hinjewadi?", answer: "Land prices near Hinjewadi vary significantly based on distance from the IT park, road connectivity, and development status. For current pricing specific to individual projects, please refer to the RERA registration details of each project — legally mandated pricing must be disclosed there. We can provide a no-obligation market briefing." },
  ],
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  train: Train,
  road:  Road,
  "trending-up": TrendingUp,
  building2: Building2,
  metro:  Building2,
  anchor: MapPin,
  home:   Building2,
  cpu:    Building2,
};

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const location = LOCATIONS.find((l) => l.slug === slug);
  if (!location) notFound();

  const locationProjects = PROJECTS.filter((p) => p.city.toLowerCase() === slug);
  const faqs = LOCATION_FAQS[slug] ?? [];

  const breadcrumbs = [
    { name: "Locations", href: "/locations" },
    { name: location.name, href: `/locations/${slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={localBusinessSchema(slug === "vasai" ? 1 : 0)} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden" aria-label={`${location.name} hero`}>
        <Image
          src={location.heroImage}
          alt={`Real estate and property investment in ${location.name}, Maharashtra`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 gradient-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <div className="flex items-center gap-2 text-white/70 text-sm mb-3">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            Maharashtra, India
          </div>
          <h1 className="font-display font-bold text-4xl lg:text-5xl text-white mb-3">
            Real Estate in {location.name}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">{location.tagline}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Highlights */}
      <section className="py-12 bg-neutral-50 border-b border-neutral-200" aria-labelledby={`${slug}-highlights-heading`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id={`${slug}-highlights-heading`} className="sr-only">Market highlights for {location.name}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {location.highlights.map((h) => {
              const Icon = ICON_MAP[h.icon] ?? MapPin;
              return (
                <div key={h.title} className="flex gap-3">
                  <Icon className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-neutral-500 mb-0.5">{h.title}</div>
                    <div className="text-sm font-semibold text-primary">{h.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Market overview */}
      <section className="py-16 lg:py-24" aria-labelledby={`${slug}-overview-heading`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 id={`${slug}-overview-heading`} className="font-display font-bold text-2xl text-primary mb-5">
                {location.name} Real Estate Market Overview
              </h2>
              <div className="prose-brand">
                <p>{location.description}</p>
                <p>
                  Our team has been active in the {location.name} market since {2020}, advising
                  buyers on site selection, title verification, and RERA compliance. We maintain
                  active coverage across{" "}
                  {location.areas.join(", ")}{" "}
                  through our on-ground network.
                </p>
                <p>
                  All investment decisions should be made after independent verification of
                  documents, RERA registration, and, where appropriate, consultation with a
                  qualified financial or legal advisor. Past market trends in {location.name} do not
                  guarantee future performance.
                </p>
              </div>
            </div>

            {/* Area coverage */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6 h-fit">
              <h3 className="font-semibold text-primary mb-4">Areas We Cover</h3>
              <ul className="space-y-2">
                {location.areas.map((area) => (
                  <li key={area} className="flex items-center gap-2 text-sm text-neutral-700">
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-5 border-t border-neutral-200">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors"
                >
                  Get {location.name} Advisory
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects in this location */}
      {locationProjects.length > 0 && (
        <section className="py-14 lg:py-20 bg-neutral-50" aria-labelledby={`${slug}-projects-heading`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id={`${slug}-projects-heading`} className="font-display font-bold text-2xl text-primary mb-8">
              Our Projects in {location.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {locationProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-14 lg:py-20" aria-labelledby={`${slug}-faq-heading`}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id={`${slug}-faq-heading`} className="font-display font-bold text-2xl text-primary mb-8">
              {location.name} Real Estate — Common Questions
            </h2>
            <FAQAccordion faqs={faqs} />
          </div>
        </section>
      )}

      <CTASection
        headline={`Interested in ${location.name} Real Estate?`}
        subheadline={`Our advisory team can provide a market briefing and shortlist projects or land parcels in ${location.name} that match your requirements.`}
        primaryCta={{ label: "Request a Briefing", href: "/contact" }}
      />
    </>
  );
}
