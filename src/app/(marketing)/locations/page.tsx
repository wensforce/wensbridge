import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { CTASection } from "@/components/sections/CTASection";
import { LocationCard } from "@/components/sections/LocationCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { LOCATIONS } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Locations — Vasai, Mumbai & Pune Real Estate Markets",
  description:
    "WENSBRIDGE operates across three distinct Maharashtra real estate markets: Vasai-Virar, Mumbai, and Pune. Explore market insights, infrastructure trends, and our projects in each location.",
  keywords: ["real estate Vasai", "property Mumbai", "plots Pune", "land Maharashtra", "real estate investment MMR"],
  canonical: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Locations", href: "/locations" }])} />

      <Hero
        headline="Where We Operate"
        subheadline="Three high-potential real estate markets in Maharashtra — each at a different stage of growth, each offering distinct investment characteristics."
        imageSrc="https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=1400&q=80"
        imageAlt="Aerial view of Mumbai Metropolitan Region skyline"
        variant="minimal"
        badge="Vasai · Mumbai · Pune"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={[{ name: "Locations", href: "/locations" }]} />
      </div>

      <section className="py-16 lg:py-24" aria-labelledby="locations-grid-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="locations-grid-heading" className="sr-only">Our Locations</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {LOCATIONS.map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>

          {/* Why These Markets */}
          <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-8 lg:p-12">
            <h2 className="font-display font-bold text-2xl text-primary mb-4">
              Why the Vasai–Mumbai–Pune Corridor?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-sm text-neutral-600 leading-relaxed">
              <div>
                <h3 className="font-semibold text-primary mb-2">Vasai-Virar</h3>
                <p>
                  The Vasai-Virar Municipal Corporation area sits at the northern edge of the Mumbai
                  Metropolitan Region — offering land prices significantly below Mumbai&apos;s core
                  markets, with improving rail connectivity and the Virar-Alibaug Multimodal
                  Corridor as a transformative infrastructure driver.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">Mumbai</h3>
                <p>
                  India&apos;s financial capital remains the benchmark real estate market.
                  Our Mumbai practice focuses on advisory for society redevelopment, NRI
                  acquisitions in the western suburbs, and land transactions in established
                  business districts.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-primary mb-2">Pune</h3>
                <p>
                  Pune&apos;s western corridor — driven by IT/ITES employment in Hinjewadi,
                  Wakad, and Kharadi — has seen sustained appreciation. Metro Line 3 and Ring
                  Road development are accelerating connectivity and land values in peripheral areas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Exploring Investment in Any of These Markets?"
        subheadline="Our team can provide a no-commitment market overview and project shortlist for your preferred location."
        primaryCta={{ label: "Get Location Advisory", href: "/contact" }}
        variant="neutral"
      />
    </>
  );
}
