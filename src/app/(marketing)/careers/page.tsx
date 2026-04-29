import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY } from "@/lib/constants";
import { Briefcase, MapPin } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Careers — Join Wensbridge International",
  description:
    "Explore career opportunities at Wensbridge International Pvt Ltd — a growing real estate advisory firm operating across Vasai, Mumbai, and Pune.",
  canonical: "/careers",
});

// TODO: REPLACE_WITH_REAL_OPENINGS
const OPENINGS = [
  {
    title:    "Real Estate Advisory Executive",
    location: "Vasai / Mumbai",
    type:     "Full-time",
    description: "Support client advisory engagements — site visits, document verification, client communication, and project co-ordination across Vasai and Mumbai. Experience in real estate preferred.",
  },
  {
    title:    "NRI Client Relationship Manager",
    location: "Mumbai (Remote-friendly)",
    type:     "Full-time",
    description: "Manage NRI client relationships, coordinate property search, due diligence, and post-purchase support. Strong English communication and property knowledge required.",
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Careers", href: "/careers" }])} />

      <section className="py-14 lg:py-20 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Breadcrumbs items={[{ name: "Careers", href: "/careers" }]} />
          </div>
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">Careers</div>
            <h1 className="font-display font-bold text-3xl lg:text-4xl text-primary mb-4">
              Join Wensbridge
            </h1>
            <p className="text-neutral-600 leading-relaxed">
              We&apos;re a small, growing team building a credible real estate advisory practice
              in Maharashtra. If you&apos;re motivated by doing the right thing for clients —
              rather than maximising transaction volume — we may be a good fit.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-display font-bold text-2xl text-primary mb-8">
                Current Openings
              </h2>

              {OPENINGS.length > 0 ? (
                <div className="space-y-5">
                  {OPENINGS.map((opening) => (
                    <div
                      key={opening.title}
                      className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-[var(--shadow-card-hover)] transition-shadow"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <h3 className="font-semibold text-primary text-lg">{opening.title}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="flex items-center gap-1 text-xs text-neutral-500">
                              <MapPin className="w-3 h-3" aria-hidden="true" />
                              {opening.location}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-neutral-500">
                              <Briefcase className="w-3 h-3" aria-hidden="true" />
                              {opening.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-neutral-600 leading-relaxed">{opening.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-8 text-center">
                  <p className="text-neutral-500 text-sm">No open positions at this time.</p>
                </div>
              )}

              <div className="mt-10 bg-primary/8 rounded-xl p-6 border border-primary/10" style={{ background: "rgba(10,37,64,0.05)", borderColor: "rgba(10,37,64,0.08)" }}>
                <h3 className="font-semibold text-primary mb-2">General Applications</h3>
                <p className="text-sm text-neutral-600 mb-4">
                  Don&apos;t see a role that fits? We review general applications from motivated candidates
                  with real estate knowledge, strong ethics, and good communication skills.
                </p>
                <a
                  href={`mailto:${COMPANY.contactEmail}?subject=General Application — Wensbridge Careers`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Send General Application
                </a>
              </div>
            </div>

            <div>
              <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6">
                <h3 className="font-semibold text-primary mb-4">How to Apply</h3>
                <ol className="space-y-3 text-sm text-neutral-600 list-decimal list-inside">
                  <li>Send your CV and a short cover note (200–300 words) to {COMPANY.contactEmail}</li>
                  <li>Use the subject line: &quot;Application — [Role Name]&quot;</li>
                  <li>Include your current city and notice period</li>
                  <li>We review all applications and respond within 7 working days</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Questions About Working at Wensbridge?"
        subheadline="Email us at contact@wensbridge.in — we're happy to share more about our culture and what we're building."
        primaryCta={{ label: "Email Us", href: `mailto:${COMPANY.contactEmail}` }}
        variant="neutral"
        showPhone={false}
      />
    </>
  );
}
