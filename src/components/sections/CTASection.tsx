import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/lib/constants";

interface CTASectionProps {
  headline?:    string;
  subheadline?: string;
  primaryCta?:  { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  variant?:     "primary" | "accent" | "neutral";
  showPhone?:   boolean;
}

export function CTASection({
  headline    = "Ready to Find Your Next Property?",
  subheadline = "Speak with our advisory team about projects, land acquisition, and investment opportunities across Vasai, Mumbai, and Pune.",
  primaryCta  = { label: "Schedule a Consultation", href: "/contact" },
  secondaryCta,
  variant     = "primary",
  showPhone   = true,
}: CTASectionProps) {
  const bg =
    variant === "accent"
      ? "bg-accent"
      : variant === "neutral"
      ? "bg-neutral-50 border-y border-neutral-200"
      : "bg-primary";

  const headingColor =
    variant === "neutral" ? "text-primary" : variant === "accent" ? "text-primary" : "text-white";

  const subColor =
    variant === "neutral"
      ? "text-neutral-600"
      : variant === "accent"
      ? "text-primary/75"
      : "text-white/75";

  const btnPrimary =
    variant === "neutral"
      ? "bg-primary text-white hover:bg-primary-dark"
      : variant === "accent"
      ? "bg-primary text-white hover:bg-primary-dark"
      : "bg-accent text-primary hover:bg-accent-light";

  const btnSecondary =
    variant === "neutral"
      ? "border border-neutral-200 text-neutral-700 hover:border-primary hover:text-primary"
      : "border border-white/30 text-white hover:bg-white/10";

  return (
    <section className={`py-20 lg:py-28 ${bg}`} aria-label="Call to action">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className={`font-display font-bold text-3xl lg:text-4xl mb-4 ${headingColor}`}>
          {headline}
        </h2>
        <p className={`text-lg max-w-2xl mx-auto mb-8 leading-relaxed ${subColor}`}>
          {subheadline}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryCta.href}
            className={`inline-flex items-center gap-2 px-6 py-3.5 font-bold rounded-xl transition-all hover:scale-[1.02] text-sm shadow-sm ${btnPrimary}`}
          >
            {primaryCta.label}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className={`inline-flex items-center gap-2 px-6 py-3.5 font-semibold rounded-xl transition-colors text-sm ${btnSecondary}`}
            >
              {secondaryCta.label}
            </Link>
          )}
          {showPhone && (
            <a
              href={`tel:${COMPANY.phone}`}
              className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${subColor} hover:opacity-80`}
              aria-label={`Call us: ${COMPANY.phone}`}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {COMPANY.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
