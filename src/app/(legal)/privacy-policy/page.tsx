import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy — DPDPA 2023 Compliant",
  description: "Privacy policy for Wensbridge International Pvt Ltd — how we collect, use, and protect your personal data under the Digital Personal Data Protection Act, 2023.",
  canonical: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Privacy Policy", href: "/privacy-policy" }])} />

      <section className="py-14 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />
          </div>
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Privacy Policy</h1>
          <p className="text-sm text-neutral-500">Last updated: April 2025 · Compliant with Digital Personal Data Protection Act, 2023 (DPDPA)</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-brand">
          <h2>1. Who We Are</h2>
          <p>
            {COMPANY.name}, registered at Fort, Mumbai, is the Data Fiduciary
            responsible for your personal data collected through this website (wensbridge.in).
            Contact: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
          </p>

          <h2>2. What Personal Data We Collect</h2>
          <p>We collect the following personal data when you interact with our website:</p>
          <ul>
            <li><strong>Contact form:</strong> Name, mobile number, email address, city, area of interest, message content.</li>
            <li><strong>Newsletter signup:</strong> Email address.</li>
            <li><strong>Website analytics:</strong> IP address (anonymised), browser type, pages visited, session duration — collected via Google Analytics 4 with IP anonymisation enabled.</li>
            <li><strong>Cookies:</strong> Session cookies for website functionality; analytics cookies (only if you consent).</li>
          </ul>

          <h2>3. Why We Collect Your Data (Purpose & Lawful Basis)</h2>
          <ul>
            <li><strong>Responding to inquiries:</strong> Processing contact form submissions to respond to your real estate advisory queries — lawful basis: your consent (DPDPA Section 6).</li>
            <li><strong>Newsletter:</strong> Sending market insights and updates you subscribed to — lawful basis: your consent; you may withdraw at any time.</li>
            <li><strong>Analytics:</strong> Understanding website usage to improve our service — lawful basis: legitimate interest, subject to cookie consent.</li>
            <li><strong>Legal compliance:</strong> Retaining certain records as required by applicable law.</li>
          </ul>

          <h2>4. How We Use Your Data</h2>
          <p>
            We use your personal data solely for the purposes stated above. We do not sell your
            personal data to third parties. We do not share your data with real estate portals,
            data brokers, or marketing aggregators.
          </p>

          <h2>5. Data Sharing</h2>
          <p>We share your data with:</p>
          <ul>
            <li><strong>Resend.com</strong> (email delivery) — for sending you our response to form submissions.</li>
            <li><strong>Google LLC</strong> (Google Analytics 4) — anonymised analytics data under Google&apos;s data processing terms.</li>
            <li><strong>Legal authorities</strong> — where required by applicable law, court order, or regulatory authority.</li>
          </ul>

          <h2>6. Data Retention</h2>
          <p>
            Contact form data is retained for a maximum of 3 years from the date of submission,
            unless you request deletion earlier. Newsletter subscriber data is retained until you
            unsubscribe. Analytics data follows Google Analytics&apos; standard retention periods.
          </p>

          <h2>7. Your Rights (Under DPDPA 2023)</h2>
          <p>As a Data Principal, you have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you.</li>
            <li>Correct inaccurate personal data.</li>
            <li>Request erasure of your personal data (subject to legal retention obligations).</li>
            <li>Withdraw consent at any time (this does not affect the lawfulness of prior processing).</li>
            <li>Nominate a person to exercise rights on your behalf in case of incapacity or death.</li>
            <li>File a grievance with us, and if unresolved, with the Data Protection Board of India.</li>
          </ul>
          <p>
            To exercise any of these rights, email{" "}
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>{" "}
            with &ldquo;Data Rights Request&rdquo; in the subject line. We will respond within 30 days.
          </p>

          <h2>8. Cookies</h2>
          <p>
            We use strictly necessary cookies for website functionality and, with your consent,
            analytics cookies. You can manage cookie preferences through our cookie consent banner.
            See our <a href="/cookie-policy">Cookie Policy</a> for details.
          </p>

          <h2>9. Data Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal
            data, including HTTPS encryption, access controls, and regular security reviews.
            No method of transmission over the internet is completely secure; we cannot guarantee
            absolute security.
          </p>

          <h2>10. Third-Party Links</h2>
          <p>
            This website may link to third-party sites (e.g., MahaRERA portal, Google Maps).
            We are not responsible for the privacy practices of these sites.
          </p>

          <h2>11. Children&apos;s Privacy</h2>
          <p>
            Our services are not directed to individuals under 18 years of age. We do not
            knowingly collect personal data from minors.
          </p>

          <h2>12. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy as regulatory requirements or our practices change.
            Material changes will be notified via a prominent notice on this website.
          </p>

          <h2>13. Grievance Officer</h2>
          <p>
            For grievances under DPDPA 2023 or IT Act 2000:<br />
            <strong>Grievance Officer</strong><br />
            {COMPANY.name}<br />
            Fort, Mumbai – 400001, Maharashtra<br />
            Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
