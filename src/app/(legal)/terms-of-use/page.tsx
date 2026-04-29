import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms of use for the Wensbridge International website.",
  canonical: "/terms-of-use",
});

export default function TermsOfUsePage() {
  return (
    <>
      <section className="py-14 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={[{ name: "Terms of Use", href: "/terms-of-use" }]} />
          </div>
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Terms of Use</h1>
          <p className="text-sm text-neutral-500">Last updated: April 2025</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-brand">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using wensbridge.in (&ldquo;the Website&rdquo;), you agree to be bound
            by these Terms of Use and our Privacy Policy. If you do not agree, please do not use
            the Website.
          </p>

          <h2>2. Website Owner</h2>
          <p>
            The Website is operated by {COMPANY.name}, a company incorporated
            under the Companies Act 2013 and registered in Maharashtra, India.
          </p>

          <h2>3. Use of the Website</h2>
          <p>You agree to use the Website only for lawful purposes. You must not:</p>
          <ul>
            <li>Use the Website in any way that violates applicable laws or regulations.</li>
            <li>Transmit unsolicited commercial communications.</li>
            <li>Attempt to gain unauthorised access to any part of the Website or its underlying infrastructure.</li>
            <li>Reproduce, duplicate, sell, or exploit any part of the Website without our written permission.</li>
            <li>Use automated tools to scrape, crawl, or extract data from the Website.</li>
          </ul>

          <h2>4. Intellectual Property</h2>
          <p>
            All content on the Website — including text, images, logos, design, and code — is the
            property of {COMPANY.name} or its licensors and is protected by copyright and other
            intellectual property laws. You may view and print content for personal, non-commercial
            use only.
          </p>

          <h2>5. No Professional Advice</h2>
          <p>
            Content on this Website is for general informational purposes only. It does not constitute
            legal, financial, tax, or real estate advice. You should obtain independent professional
            advice before making any investment or property purchase decision.
          </p>

          <h2>6. Third-Party Links</h2>
          <p>
            The Website may contain links to third-party websites. These links are provided for
            convenience only. We do not endorse, control, or take responsibility for the content
            of third-party sites.
          </p>

          <h2>7. Disclaimer of Warranties</h2>
          <p>
            The Website is provided &ldquo;as is&rdquo; without any warranties, express or implied.
            We do not warrant that the Website will be uninterrupted, error-free, or free of viruses.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, {COMPANY.name} shall not be liable
            for any indirect, incidental, special, consequential, or punitive damages arising from
            use of or inability to use the Website.
          </p>

          <h2>9. Governing Law</h2>
          <p>
            These Terms are governed by the laws of India. Any disputes arising shall be subject
            to the exclusive jurisdiction of courts in Mumbai, Maharashtra.
          </p>

          <h2>10. Changes</h2>
          <p>
            We reserve the right to modify these Terms at any time. Continued use of the Website
            after changes constitutes acceptance of the revised Terms.
          </p>

          <h2>11. Contact</h2>
          <p>
            For queries regarding these Terms:{" "}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
