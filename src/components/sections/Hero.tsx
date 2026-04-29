"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

/* ── Shared types ─────────────────────────────────────────────────── */
interface HeroProps {
  headline:      string;
  subheadline:   string;
  imageSrc:      string;
  imageAlt:      string;
  primaryCta?:   { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  badge?:        string;
  variant?:      "default" | "split" | "minimal";
  showScroll?:   boolean;
}

/* ── Shared badge element ─────────────────────────────────────────── */
function Badge({ text, dark = false }: { text: string; dark?: boolean }) {
  return dark ? (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-xs font-semibold text-white/90 mb-6">
      {text}
    </div>
  ) : (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-xs font-semibold text-accent mb-5">
      {text}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────
   VARIANT: "default" — full-bleed parallax (the only variant that
   uses useScroll / useTransform, keeping those hooks in one component
   that always renders with ref attached)
────────────────────────────────────────────────────────────────── */
function HeroDefault({
  headline,
  subheadline,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
  badge,
  showScroll = false,
}: Omit<HeroProps, "variant">) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target:  ref,
    offset:  ["start start", "end start"],
  });
  const y       = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[88vh] lg:min-h-screen flex items-end overflow-hidden"
      aria-label="Hero section"
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 gradient-overlay" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {badge && <Badge text={badge} dark />}
          <h1 className="text-display font-display font-bold text-white mb-5 leading-[1.08]">
            {headline}
          </h1>
          <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
            {subheadline}
          </p>
          <div className="flex flex-wrap gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-primary font-bold rounded-xl hover:bg-accent-light transition-all hover:scale-[1.02] text-sm shadow-lg"
              >
                {primaryCta.label}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all border border-white/20 text-sm"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {showScroll && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 text-white/50" aria-hidden="true" />
        </motion.div>
      )}
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   VARIANT: "split" — no scroll hooks, ref never needed
────────────────────────────────────────────────────────────────── */
function HeroSplit({
  headline,
  subheadline,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
  badge,
}: Omit<HeroProps, "variant" | "showScroll">) {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(#0A2540 1px, transparent 1px), linear-gradient(to right, #0A2540 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative max-w-360 mx-auto px-6 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center py-24 lg:py-32">

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {badge && (
              <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-6">{badge}</p>
            )}
            <h1
              className="font-display font-bold text-primary leading-[1.05] tracking-tight mb-5"
              style={{ fontSize: "clamp(2.2rem, 3.5vw + 0.5rem, 4rem)" }}
            >
              {headline}
            </h1>
            <p className="text-lg text-neutral-600 leading-relaxed mb-8 max-w-lg">{subheadline}</p>
            <div className="flex flex-wrap gap-3">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all text-sm shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02]"
                >
                  {primaryCta.label}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-neutral-200 text-neutral-700 font-semibold rounded-full hover:border-primary hover:text-primary transition-all text-sm"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </motion.div>

          {/* Image column */}
          <motion.div
            className="relative h-100 lg:h-130 rounded-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="absolute inset-0 bg-linear-to-br from-primary/30 to-transparent" />
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-200" aria-hidden="true" />
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   VARIANT: "minimal" — static, no motion hooks at all
────────────────────────────────────────────────────────────────── */
function HeroMinimal({
  headline,
  subheadline,
  badge,
}: Pick<HeroProps, "headline" | "subheadline" | "badge">) {
  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-20 bg-background overflow-hidden">
      {/* Subtle grid texture — matches home hero */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(#0A2540 1px, transparent 1px), linear-gradient(to right, #0A2540 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative max-w-360 mx-auto px-6 lg:px-12 xl:px-16">
        {badge && (
          <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-5">
            {badge}
          </p>
        )}
        <h1
          className="font-display font-bold text-primary leading-[1.05] tracking-tight mb-5"
          style={{ fontSize: "clamp(2.4rem, 4vw + 0.5rem, 4.5rem)" }}
        >
          {headline}
        </h1>
        {subheadline && (
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            {subheadline}
          </p>
        )}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-200" aria-hidden="true" />
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────────
   Public export — dispatches to the correct component so each one
   always renders with exactly the hooks it needs.
────────────────────────────────────────────────────────────────── */
export function Hero(props: HeroProps) {
  const { variant = "default" } = props;

  if (variant === "minimal") {
    return (
      <HeroMinimal
        headline={props.headline}
        subheadline={props.subheadline}
        badge={props.badge}
      />
    );
  }

  if (variant === "split") {
    return (
      <HeroSplit
        headline={props.headline}
        subheadline={props.subheadline}
        imageSrc={props.imageSrc}
        imageAlt={props.imageAlt}
        primaryCta={props.primaryCta}
        secondaryCta={props.secondaryCta}
        badge={props.badge}
      />
    );
  }

  return <HeroDefault {...props} />;
}
