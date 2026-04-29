import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer — Real Estate & Investment Disclosures",
  description: "Important legal disclaimers and RERA disclosures for Wensbridge International Pvt Ltd.",
  canonical: "/disclaimer",
  noIndex: false,
});

export default function DisclaimerPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Disclaimer", href: "/disclaimer" }])} />

      <section className="py-14 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={[{ name: "Disclaimer", href: "/disclaimer" }]} />
          </div>
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Disclaimer</h1>
          <p className="text-sm text-neutral-500">Last updated: April 2025</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-brand">
          <h2>General Disclaimer</h2>
          <p>
            The information on this website is provided by {COMPANY.name} (&ldquo;Wensbridge&rdquo;,
            &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) for general informational purposes
            only. It does not constitute legal, financial, investment, or real estate advice. You should
            not act or refrain from acting on the basis of any information on this website without
            first obtaining independent professional advice specific to your circumstances.
          </p>

          <h2>Real Estate Investment Risks</h2>
          <p>
            Real estate investments are subject to market risks, regulatory risks, and liquidity
            constraints. The value of a property may go up or down. Past performance of any property
            market, micro-market, or individual project does not guarantee future results.
          </p>
          <p>
            We do not represent, warrant, or guarantee that any investment will achieve specific
            returns, yield, or capital appreciation. Any projections or forward-looking statements
            on this website are subject to significant uncertainty and may differ materially from
            actual outcomes.
          </p>

          {/* <h2>MahaRERA Disclosure</h2>
          <p>
            {COMPANY.name} is registered with MahaRERA (Registration No. {COMPANY.mahaRera}). All
            projects marketed by us that fall within RERA&apos;s ambit are individually registered
            with MahaRERA. Buyers are advised to independently verify project registration details,
            including possession timelines, project status, and any litigation or regulatory orders,
            directly at{" "}
            <a
              href="https://maharera.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              maharera.mahaonline.gov.in
            </a>
            .
          </p> */}
          <p>
            The pricing disclosed on this website is indicative only. Legally binding pricing as
            per MahaRERA registration applies. All pricing is subject to stamp duty, registration
            charges, GST, and other applicable charges, which are the buyer&apos;s responsibility
            unless specifically agreed otherwise in writing.
          </p>

          <h2>No Offer to Sell</h2>
          <p>
            Nothing on this website constitutes an offer to sell or a solicitation to purchase any
            property. Any interest expressed through forms on this website constitutes only an
            expression of interest and does not create any binding obligation on either party.
            A binding agreement to purchase exists only when a formally executed and registered sale
            agreement is in place.
          </p>

          <h2>Third-Party Content</h2>
          <p>
            This website may reference third-party infrastructure projects, government schemes, or
            market data from publicly available sources. We do not verify the accuracy or currency
            of such third-party information and are not responsible for any reliance placed on it.
            Infrastructure project timelines and government policies are subject to change without notice.
          </p>

          <h2>Photographs and Renderings</h2>
          <p>
            Photographs, artistic renderings, and conceptual images on this website are for
            illustrative purposes only and may not accurately represent the final project, surrounding
            area, or specifications. Buyers should verify actual specifications, areas, and finishes
            against the approved plans and RERA-registered documents.
          </p>

          <h2>NRI and Foreign Investment</h2>
          <p>
            Information regarding NRI property purchase, FEMA regulations, and tax implications is
            general in nature and may not reflect the most current regulatory position. FEMA regulations
            and tax rules change; buyers should consult a qualified FEMA attorney and a chartered
            accountant before making any investment or repatriation decision.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, {COMPANY.name} and its directors,
            employees, and agents exclude all liability for any loss or damage — direct, indirect,
            incidental, consequential, or punitive — arising from use of or reliance on information
            on this website.
          </p>

          <h2>Contact</h2>
          <p>
            For legal inquiries: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
