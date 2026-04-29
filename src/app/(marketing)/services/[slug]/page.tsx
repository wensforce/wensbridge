import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { CTASection } from "@/components/sections/CTASection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SERVICES } from "@/lib/data";
import { SERVICE_SLUGS } from "@/lib/constants";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.title} — Real Estate Services in Maharashtra`,
    description: service.tagline,
    keywords:    [service.title, "real estate Maharashtra", "Vasai Mumbai Pune"],
    canonical:   `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Services", href: "/services" },
    { name: service.title, href: `/services/${slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <Hero
        headline={service.title}
        subheadline={service.tagline}
        imageSrc={service.heroImage}
        imageAlt={`${service.title} — Wensbridge International services`}
        variant="split"
        badge="Wensbridge Services"
        primaryCta={{ label: "Enquire Now", href: "/contact" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Description */}
      <section className="py-14 lg:py-20" aria-labelledby="service-desc-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 id="service-desc-heading" className="font-display font-bold text-2xl text-primary mb-5">
                About This Service
              </h2>
              <p className="text-neutral-600 leading-relaxed">{service.description}</p>
            </div>

            {/* Deliverables */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6">
              <h3 className="font-semibold text-primary mb-4">What You Receive</h3>
              <ul className="space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-14 lg:py-20 bg-neutral-50" aria-labelledby="service-process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="service-process-heading" className="font-display font-bold text-2xl text-primary mb-10">
            How the Process Works
          </h2>
          <ProcessTimeline steps={service.steps} />
        </div>
      </section>

      {/* FAQs */}
      {service.faqs.length > 0 && (
        <section className="py-14 lg:py-20" aria-labelledby="service-faq-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="service-faq-heading" className="font-display font-bold text-2xl text-primary mb-8">
              Frequently Asked Questions
            </h2>
            <FAQAccordion faqs={service.faqs} />
          </div>
        </section>
      )}

      <CTASection
        headline={`Interested in ${service.title}?`}
        subheadline="Reach out to discuss your requirements and how we can support you."
        primaryCta={{ label: "Schedule a Consultation", href: "/contact" }}
      />
    </>
  );
}
