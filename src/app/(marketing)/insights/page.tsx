import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { InsightCard } from "@/components/sections/InsightCard";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { INSIGHTS } from "@/lib/data";
import { INSIGHT_CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Insights — Real Estate Market Reports, Legal Guides & Investment Tips",
  description:
    "Research, legal guides, and market reports from Wensbridge International on Maharashtra real estate — MahaRERA compliance, Vasai land market, NRI property, and more.",
  keywords: ["real estate insights Maharashtra", "Vasai Virar market report", "MahaRERA guide", "NRI property India"],
  canonical: "/insights",
});

export default function InsightsPage() {
  const byCategory = INSIGHT_CATEGORIES.map((cat) => ({
    category: cat,
    posts:    INSIGHTS.filter((i) => i.category === cat),
  })).filter((g) => g.posts.length > 0);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Insights", href: "/insights" }])} />

      <Hero
        headline="Market Insights & Guides"
        subheadline="Research, regulatory updates, and practical guides to help buyers, NRIs, and investors navigate Maharashtra real estate with confidence."
        imageSrc="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&q=80"
        imageAlt="Real estate research and market insights — Wensbridge Knowledge Centre"
        variant="minimal"
        badge="Knowledge Centre"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={[{ name: "Insights", href: "/insights" }]} />
      </div>

      <section className="py-16 lg:py-24" aria-label="Insights listing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* All insights grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {INSIGHTS.map((insight) => (
              <InsightCard key={insight.slug} insight={insight} />
            ))}
          </div>

          {/* By category */}
          <div className="border-t border-neutral-200 pt-12 space-y-10">
            <h2 className="font-display font-bold text-2xl text-primary">Browse by Topic</h2>
            {byCategory.map(({ category, posts }) => (
              <div key={category}>
                <h3 className="font-semibold text-lg text-primary mb-4 pb-3 border-b border-neutral-100">
                  {category}
                </h3>
                <div className="space-y-3">
                  {posts.map((insight) => (
                    <InsightCard key={insight.slug} insight={insight} variant="horizontal" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-14 bg-primary" aria-label="Subscribe to insights">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl text-white mb-2">
            Get Monthly Market Updates
          </h2>
          <p className="text-sm text-white/70 mb-6">
            Subscribe for research reports and regulatory updates relevant to Maharashtra real estate.
          </p>
          <NewsletterForm placeholder="Your email address" />
        </div>
      </section>
    </>
  );
}
