import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";

// Inline SVG brand icons (lucide-react v1 removed social brand icons)
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
    </svg>
  );
}
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}
import { COMPANY, OFFICES, SOCIAL_LINKS, FOOTER_LINKS } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white" aria-label="Site footer">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1 — Brand */}
          <div className="lg:col-span-1">
            <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md mb-2"
            aria-label={`${COMPANY.name} — Home`}
          >
            <Image
              src="/wensbridge-logo.png"
              alt="WENSBRIDGE"
              width={48}
              height={48}
              className="w-12 h-12 shrink-0"
              priority
            />
            <div className="leading-none">
              <div className="font-logo uppercase text-[25px] text-white tracking-tight">
                WENSBRIDGE
              </div>
            </div>
          </Link>
            {/* <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-[260px]">
              {COMPANY.tagline}
            </p> */}
            <p className="text-xs text-white/50 leading-relaxed mb-6 max-w-[260px]">
              Real estate builder, developer, and land advisory firm operating across Vasai, Mumbai, and Pune.
              Society redevelopment advisory in association with Wens Force International Pvt Ltd.
            </p>
            {/* Social Links */}
            {/* <div className="flex items-center gap-3">
              {[
                { href: SOCIAL_LINKS.linkedin, icon: LinkedInIcon, label: "LinkedIn" },
                { href: SOCIAL_LINKS.instagram, icon: InstagramIcon, label: "Instagram" },
                { href: SOCIAL_LINKS.youtube, icon: YoutubeIcon, label: "YouTube" },
                { href: SOCIAL_LINKS.twitter, icon: XIcon, label: "X / Twitter" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-md bg-white/10 hover:bg-accent hover:text-primary flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div> */}
          </div>

          {/* Column 2 — Services */}
          <div>
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-4">
              Contact
            </h3>
            <div className="space-y-5">
              {OFFICES.map((office) => (
                <div key={office.label} className="space-y-1.5">
                  <p className="text-xs font-semibold text-accent">{office.label}</p>
                  <address className="not-italic">
                    <div className="flex gap-2 text-sm text-white/70">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/40" aria-hidden="true" />
                      <span className="leading-relaxed">{office.address}</span>
                    </div>
                  </address>
                </div>
              ))}

              <div className="space-y-2 pt-1">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-accent transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
                  {COMPANY.phone}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-accent transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statutory info bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-white/40">
              © {year} {COMPANY.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-white/40 hover:text-white/70 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <p className="mt-4 text-xs text-white/30 leading-relaxed max-w-4xl">
            Real estate investments are subject to market risks. This website does not constitute an offer to sell or a solicitation to purchase any property. All project details are for information purposes only. Buyers are advised to verify all information independently, including MahaRERA registration at maharera.mahaonline.gov.in, before making any investment decision.{" "}
            <Link href="/disclaimer" className="underline hover:text-white/60 transition-colors">
              Read full disclaimer
              <ExternalLink className="inline w-2.5 h-2.5 ml-0.5" aria-hidden="true" />
            </Link>
          </p>
          <p className="mt-3 text-xs text-white/25">
            CIN: {COMPANY.cin} &nbsp;·&nbsp; Registered Office: Fort, Mumbai 400001, Maharashtra, India
          </p>
        </div>
      </div>
    </footer>
  );
}
