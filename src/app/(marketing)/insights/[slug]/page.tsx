import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, Calendar, ArrowLeft, Tag } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { CTASection } from "@/components/sections/CTASection";
import { InsightCard } from "@/components/sections/InsightCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { INSIGHTS } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = INSIGHTS.find((i) => i.slug === slug);
  if (!insight) return {};
  return buildMetadata({
    title:       insight.title,
    description: insight.excerpt,
    keywords:    insight.tags,
    canonical:   `/insights/${slug}`,
    type:        "article",
    publishedAt: insight.publishedAt,
    updatedAt:   insight.updatedAt,
    ogImage:     insight.coverImage,
  });
}

// Sample article body content — TODO: REPLACE_WITH_REAL_MDX_CONTENT
const SAMPLE_CONTENT: Record<string, string[]> = {
  "understanding-maharera-plotted-developments": [
    "The Real Estate (Regulation and Development) Act 2016 — commonly known as RERA — brought plotted developments under its regulatory ambit, mandating that developers register projects with the respective state authority before commencing marketing or accepting bookings. In Maharashtra, this authority is MahaRERA.",
    "For a plotted development to fall under RERA's jurisdiction in Maharashtra, either of two thresholds must be met: the total land area of the layout exceeds 500 sq mt, or the project comprises more than 8 plots. Most commercial plotted layouts easily meet both thresholds.",
    "Under MahaRERA registration, developers are required to disclose: the sanctioned layout plan, NA conversion orders, encumbrance certificates, proposed infrastructure details, possession timelines, and the RERA registration number — all of which buyers can independently verify at maharera.mahaonline.gov.in.",
    "Before purchasing a plot in any layout, buyers should: (1) Verify the RERA registration number directly on the MahaRERA portal, (2) Confirm that the 7/12 extract for the land shows NA zone designation, (3) Review the layout plan approved by the local authority, (4) Check for litigation or encumbrances through the EC (Encumbrance Certificate), and (5) Engage an independent advocate for title opinion.",
    "One critical protection RERA provides buyers is the escrow mechanism — developers are required to deposit 70% of buyer funds collected into a designated escrow account, which can only be drawn down for actual construction expenses. This reduces the risk of fund diversion that plagued pre-RERA developments.",
    "Possession timelines committed at the time of RERA registration are legally binding. If a developer delays beyond the committed date without buyer consent, the buyer has the right to seek a refund with interest, or continue with the project and claim compensation.",
    "Buyers are strongly advised to read the RERA registration documents — particularly the Schedule of Payment, Disclosure Documents, and the Sale Agreement — carefully before signing or making any payment.",
  ],
  "vasai-virar-real-estate-market-2025": [
    "The Vasai-Virar Municipal Corporation (VVMC) area, encompassing approximately 380 sq km at the northern edge of the Mumbai Metropolitan Region, has been experiencing accelerating real estate activity — driven by a combination of infrastructure investment, improving social amenities, and land prices that remain a fraction of core Mumbai markets.",
    "The Virar-Alibaug Multimodal Corridor is among the most significant long-term infrastructure projects affecting the region. While timelines for such projects are subject to revision, the planned corridor would connect Virar to Alibaug via a high-speed transport route passing through several nodes of the MMR, potentially transforming accessibility across the region's northern edge.",
    "Western Railway connectivity remains Vasai-Virar's most important transit asset — direct rail access to Churchgate via the Western line, with stations at Vasai Road, Naigaon, Nalasopara, and Virar, has sustained the region's appeal as a working-professional residential market. Frequency and capacity upgrades have been a recurring theme in railway budgets.",
    "Land prices in Vasai West and Virar West have shown appreciation over the 2019-2025 period, though the rate has varied significantly by micro-market. NA converted residential plots in well-connected locations close to the railway stations have seen stronger interest than peripheral agricultural land. Buyers should note that past appreciation trends are not indicative of future performance.",
    "Infrastructure timelines in India are subject to revisions, and investments based on infrastructure-driven price appreciation theses carry execution risk. We recommend that buyers evaluate plots on their standalone merit — connectivity today, title clarity, and RERA compliance — rather than speculating on future infrastructure impact.",
    "Regarding supply: the Vasai-Virar market has seen a meaningful increase in RERA-registered plotted layout launches since 2022, which increases buyer choices but also requires careful developer and project evaluation.",
  ],
  "nri-property-purchase-india-guide": [
    "Non-Resident Indians (NRIs holding valid Indian passports) and Overseas Citizens of India (OCI cardholders) can purchase immovable property in India subject to the guidelines issued under FEMA (Foreign Exchange Management Act, 1999) and the regulations framed thereunder.",
    "Permissible property types: NRIs and OCIs can freely purchase residential and commercial properties in India. They cannot purchase agricultural land, plantation property, or farmhouses without specific prior approval from the Reserve Bank of India (RBI). Any acquisition must be for bona fide personal use or investment — not for purely speculative transactions.",
    "Payment must be made through banking channels using foreign exchange brought from abroad, or from funds held in NRE/FCNR accounts. Payments from NRO accounts are also permissible for purchase of immovable property, subject to repatriation limits. Cash transactions are not permitted for property purchases above ₹20,000 under Indian income tax law.",
    "When an Indian resident buys property from an NRI seller, TDS under Section 195 of the Income Tax Act applies on the full sale consideration (not just the capital gain). The applicable rate depends on the nature of the capital gain (long-term or short-term) and whether a Double Taxation Avoidance Agreement (DTAA) with the NRI's country of residence reduces the rate. The buyer must deduct TDS, obtain a TAN, and deposit the TDS with the income tax department before the transaction is registered. Failure to do so creates liability for the buyer.",
    "Power of Attorney: In practice, many NRI property purchases are completed using a duly executed, apostilled, and notarised Power of Attorney (POA). The POA must be carefully drafted to authorise specific acts (signing the sale agreement, appearing before the registrar, etc.) and should be registered in India upon execution for stronger legal standing. We strongly recommend engaging both an Indian advocate and an NRI-specialist CA before executing a POA for property transactions.",
    "Repatriation of sale proceeds: NRIs can repatriate up to USD 1 million per financial year from their NRO account. Sale proceeds from a maximum of two residential properties can be repatriated from the NRE account, subject to conditions including holding the property for a minimum period. Conditions change; confirm current rules with your bank and CA before relying on repatriation assumptions in your investment thesis.",
    "RERA verification is identical for NRIs as for resident buyers — all RERA-registered project details can be verified at maharera.mahaonline.gov.in. NRIs should insist on dealing only with RERA-registered developers and projects.",
  ],
};

function renderContent(slug: string) {
  const paras = SAMPLE_CONTENT[slug];
  if (!paras) return (
    <p className="text-neutral-600">
      {/* TODO: REPLACE_WITH_REAL_MDX_CONTENT */}
      Full article content will be available soon.
    </p>
  );
  return paras.map((para, i) => (
    <p key={i} className="mb-5 text-neutral-600 leading-relaxed">{para}</p>
  ));
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insight = INSIGHTS.find((i) => i.slug === slug);
  if (!insight) notFound();

  const relatedInsights = INSIGHTS.filter(
    (i) => i.slug !== slug && i.category === insight.category,
  ).slice(0, 2);

  const breadcrumbs = [
    { name: "Insights", href: "/insights" },
    { name: insight.title, href: `/insights/${slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={articleSchema(insight)} />

      {/* Cover image */}
      <div className="relative h-[42vh] min-h-[280px] overflow-hidden">
        <Image
          src={insight.coverImage}
          alt={insight.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-6 mb-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        {/* Article header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/8 text-primary" style={{ background: "rgba(10,37,64,0.08)" }}>
              {insight.category}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-neutral-500">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {insight.readingTime}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-neutral-500">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl lg:text-4xl text-primary mb-5 leading-tight">
            {insight.title}
          </h1>

          <div className="flex items-center gap-3 pt-5 border-t border-neutral-200">
            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-neutral-200 shrink-0">
              <Image
                src={insight.author.avatar}
                alt={insight.author.name}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-primary">{insight.author.name}</div>
              <div className="text-xs text-neutral-500">{insight.author.role}</div>
            </div>
          </div>
        </header>

        {/* Article body */}
        <article className="prose-brand mb-12" aria-label="Article content">
          {/* Disclaimer */}
          <div className="bg-amber-50 border-l-4 border-amber-400 px-5 py-4 mb-8 text-sm text-amber-800 rounded-r-lg">
            <strong>Disclaimer:</strong> This article is for informational purposes only and does not
            constitute legal, financial, or investment advice. Consult qualified professionals before
            making property investment decisions. Regulatory rules change frequently — verify current
            guidelines with appropriate authorities.
          </div>

          {renderContent(slug)}
        </article>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-10 border-b border-neutral-200">
          <Tag className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
          {insight.tags.map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600 font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Back link */}
        <div className="mb-16">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Insights
          </Link>
        </div>
      </div>

      {/* Related */}
      {relatedInsights.length > 0 && (
        <section className="py-14 bg-neutral-50 border-t border-neutral-200" aria-label="Related articles">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-xl text-primary mb-6">
              Related Insights
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {relatedInsights.map((i) => (
                <InsightCard key={i.slug} insight={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        headline="Have Questions About Your Specific Situation?"
        subheadline="Our advisory team can help you apply these insights to your property goals in Maharashtra."
        primaryCta={{ label: "Schedule Advisory Call", href: "/contact" }}
        variant="neutral"
        showPhone={false}
      />
    </>
  );
}
