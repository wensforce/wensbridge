import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { COMPANY, OFFICES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Schedule a Real Estate Consultation",
  description:
    "Contact Wensbridge International for real estate advisory, project inquiries, land acquisition support, or NRI property services. Offices in Fort Mumbai and Vasai West.",
  keywords: ["contact Wensbridge", "real estate consultation Mumbai", "property advisory Vasai", "NRI property India contact"],
  canonical: "/contact",
});

const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? COMPANY.whatsapp.replace("+", "");

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", href: "/contact" }])} />
      <JsonLd data={localBusinessSchema(0)} />

      {/* Page header */}
      <section className="py-14 lg:py-20 bg-neutral-50 border-b border-neutral-200" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto pt-2 mb-8">
            <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
          </div>
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">Get in Touch</div>
            <h1 id="contact-heading" className="font-display font-bold text-3xl lg:text-4xl text-primary mb-4">
              Schedule a Consultation
            </h1>
            <p className="text-neutral-600 leading-relaxed">
              Whether you&apos;re evaluating a project, looking for land advisory, or need NRI property support —
              share your requirement and our team will get back to you within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Contact Info */}
            <div className="space-y-8">
              {/* WhatsApp */}
              <div className="bg-[#25D366]/8 border border-[#25D366]/20 rounded-xl p-5" style={{ background: "rgba(37,211,102,0.06)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-primary">WhatsApp</span>
                </div>
                <p className="text-sm text-neutral-600 mb-3">
                  For quick queries, connect on WhatsApp. Typical response within a few hours.
                </p>
                <a
                  href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hello, I'd like to enquire about Wensbridge real estate services.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white text-sm font-semibold rounded-lg hover:bg-[#20bc5a] transition-colors"
                >
                  Open WhatsApp
                </a>
              </div>

              {/* Offices */}
              {OFFICES.map((office) => (
                <div key={office.label} className="space-y-3">
                  <h2 className="font-semibold text-primary">{office.label}</h2>
                  <address className="not-italic space-y-2">
                    <div className="flex gap-2 text-sm text-neutral-600">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-neutral-400" aria-hidden="true" />
                      {office.address}
                    </div>
                    <a
                      href={`tel:${office.phone}`}
                      className="flex items-center gap-2 text-sm text-neutral-600 hover:text-primary transition-colors"
                    >
                      <Phone className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                      {office.phone}
                    </a>
                    <a
                      href={`mailto:${office.email}`}
                      className="flex items-center gap-2 text-sm text-neutral-600 hover:text-primary transition-colors"
                    >
                      <Mail className="w-4 h-4 text-neutral-400" aria-hidden="true" />
                      {office.email}
                    </a>
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                      <Clock className="w-4 h-4 text-neutral-400 shrink-0" aria-hidden="true" />
                      {office.hours}
                    </div>
                  </address>
                </div>
              ))}

              {/* Map placeholder — TODO: embed real Google Map */}
              <div className="rounded-xl overflow-hidden border border-neutral-200 h-48 bg-neutral-100 flex items-center justify-center">
                <div className="text-center text-neutral-400 text-sm">
                  <MapPin className="w-6 h-6 mx-auto mb-1" aria-hidden="true" />
                  <p>Map embed</p>
                  <p className="text-xs mt-1">
                    {/* TODO: REPLACE_WITH_REAL_GOOGLE_MAPS_EMBED */}
                    Add Google Maps iframe here
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-neutral-200 shadow-[var(--shadow-card)] p-6 lg:p-8">
                <h2 className="font-display font-bold text-xl text-primary mb-1">Send Us a Message</h2>
                <p className="text-sm text-neutral-500 mb-6">
                  All fields marked <span aria-hidden="true">*</span> are required. We respond within one business day.
                </p>
                <ContactForm />
              </div>

              {/* Disclaimer */}
              <p className="text-xs text-neutral-400 mt-4 leading-relaxed">
                Submitting this form does not create a client-advisor relationship.
                Information shared is subject to our{" "}
                <a href="/privacy-policy" className="underline hover:text-neutral-600">Privacy Policy</a>.
                We do not sell or share your information with third parties.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
