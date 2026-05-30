import type { Metadata } from "next";
import { buildMetadata, DEFAULT_KEYWORDS } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema, localBusinessSchema } from "@/lib/schema";
import { CTASection } from "@/components/sections/CTASection";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeTicker } from "@/components/home/HomeTicker";
import { HomeServicesBento } from "@/components/home/HomeServicesBento";
import { HomeProjectsShowcase } from "@/components/home/HomeProjectsShowcase";
import { HomeStatsBar } from "@/components/home/HomeStatsBar";
import { HomeInsights } from "@/components/home/HomeInsights";
import { HomeProcess } from "@/components/home/HomeProcess";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate Builders & Land Advisory — Vasai, Mumbai, Pune",
  description:
    "WENSBRIDGE Pvt Ltd — real estate builder and land advisory firm across Vasai, Mumbai, and Pune. Plotted developments registered with MahaRERA prior to marketing, title diligence, and NRI property services.",
  keywords: DEFAULT_KEYWORDS,
  canonical: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Structured Data */}
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={localBusinessSchema(0)} />

      {/* ── HERO — split layout, parallax image ────────────────── */}
      <HomeHero />

      {/* ── TICKER — trust marquee strip ───────────────────────── */}
      <HomeTicker />

      {/* ── SERVICES — asymmetric bento grid ───────────────────── */}
      <HomeServicesBento />

      {/* ── PROJECTS — large featured + two smaller ────────────── */}
      <HomeProjectsShowcase />

      {/* ── STATS — dark navy section with large numbers ───────── */}
      <HomeStatsBar />

      {/* ── INSIGHTS — editorial 3:2 magazine layout ───────────── */}
      <HomeInsights />

      {/* ── PROCESS — horizontal numbered steps ────────────────── */}
      <HomeProcess />

      {/* ── NEWSLETTER ─────────────────────────────────────────── */}
      <section className="py-14 border-y border-neutral-200 bg-neutral-50" aria-label="Newsletter signup">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl text-primary mb-2">
            Stay Informed on Maharashtra Real Estate
          </h2>
          <p className="text-sm text-neutral-600 mb-6">
            Monthly market updates, regulatory changes, and investment insights. No spam — unsubscribe any time.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────── */}
      <CTASection
        headline="Speak With Our Advisory Team"
        subheadline="Whether you're looking for a plot, evaluating land for acquisition, or need title diligence support — let's have a focused conversation about your requirements."
        primaryCta={{ label: "Schedule a Consultation", href: "/contact" }}
        secondaryCta={{ label: "View Projects", href: "/projects" }}
        showPhone
      />
    </>
  );
}
