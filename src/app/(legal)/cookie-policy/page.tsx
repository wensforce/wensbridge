import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description: "Cookie policy for Wensbridge International — how we use cookies and how to manage your preferences.",
  canonical: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <section className="py-14 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Breadcrumbs items={[{ name: "Cookie Policy", href: "/cookie-policy" }]} />
          </div>
          <h1 className="font-display font-bold text-3xl text-primary mb-2">Cookie Policy</h1>
          <p className="text-sm text-neutral-500">Last updated: April 2025</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-brand">
          <h2>What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on your device by websites you visit. They are widely
            used to make websites work efficiently and to provide reporting information.
          </p>

          <h2>How We Use Cookies</h2>
          <p>We use the following categories of cookies on wensbridge.in:</p>

          <h3>Strictly Necessary Cookies</h3>
          <p>
            These cookies are essential for the website to function and cannot be disabled. They
            include session management cookies that allow you to navigate the website. These do not
            require your consent under applicable law.
          </p>

          <h3>Analytics Cookies (Consent Required)</h3>
          <p>
            We use Google Analytics 4 to understand how visitors interact with our website. These
            cookies collect anonymised data about pages visited, session duration, and general
            behaviour. IP addresses are anonymised. These cookies are only set with your consent.
          </p>
          <p>
            You can opt out of Google Analytics at any time by using the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </p>

          <h2>Managing Cookies</h2>
          <p>You can manage cookie preferences in the following ways:</p>
          <ul>
            <li><strong>Cookie consent banner:</strong> When you first visit our website, you&apos;ll be presented with a consent banner allowing you to accept or decline analytics cookies.</li>
            <li><strong>Browser settings:</strong> Most browsers allow you to block or delete cookies through their settings. Note that blocking all cookies may affect website functionality.</li>
          </ul>

          <h2>Third-Party Cookies</h2>
          <p>
            If we embed third-party content (e.g., Google Maps), those providers may set their own
            cookies. We have no control over these cookies — please refer to the respective
            provider&apos;s cookie policy.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy as our practices or applicable laws change. We will
            notify you of significant changes.
          </p>

          <h2>Contact</h2>
          <p>
            Cookie queries: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        </div>
      </section>
    </>
  );
}
