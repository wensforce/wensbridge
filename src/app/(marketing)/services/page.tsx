import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate Services — Plotted Developments, Land Advisory & More",
  description:
    "Wensbridge International offers plotted developments, land advisory, title diligence, NRI property services, and society redevelopment advisory across Maharashtra.",
  keywords: ["real estate services Maharashtra", "plotted development Vasai", "land advisory Mumbai", "title diligence Maharashtra", "NRI property India"],
  canonical: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Services", href: "/services" }])} />

      <Hero
        headline="Our Services"
        subheadline="From RERA-registered plotted developments to independent land advisory and NRI property services — a full spectrum of real estate services across Maharashtra."
        imageSrc="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80"
        imageAlt="Real estate advisory consultation — Wensbridge International services"
        variant="minimal"
        badge="Maharashtra · Vasai · Mumbai · Pune"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
      </div>

      <section className="py-16 lg:py-24" aria-labelledby="services-list-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="services-list-heading" className="sr-only">All Services</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          {/* Detailed service list */}
          <div className="mt-16 space-y-8">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="grid lg:grid-cols-3 gap-8 py-8 border-t border-neutral-200 first:border-t-0"
              >
                <div>
                  <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-2">
                    Service
                  </div>
                  <h3 className="font-display font-bold text-xl text-primary mb-2">
                    {service.title}
                  </h3>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors mt-3"
                  >
                    Full details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="lg:col-span-2">
                  <p className="text-neutral-600 leading-relaxed mb-4">{service.description}</p>
                  <div>
                    <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                      Key Deliverables
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-1.5">
                      {service.deliverables.slice(0, 4).map((d) => (
                        <li key={d} className="flex items-start gap-2 text-sm text-neutral-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline="Not Sure Which Service You Need?"
        subheadline="Describe your property goal and we'll guide you to the right service — no commitment required."
        primaryCta={{ label: "Talk to Our Team", href: "/contact" }}
        variant="neutral"
      />
    </>
  );
}
