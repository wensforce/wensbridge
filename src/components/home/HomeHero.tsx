"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Shield, Phone } from "lucide-react";
import { COMPANY } from "@/lib/constants";

const HERO_STATS = [
  { value: "2019", label: "Since" },
  { value: "3",    label: "Cities" },
  { value: "100+", label: "Clients Advised" },
];

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-background overflow-hidden md:pb-4"
      aria-label="Hero section"
    >
      {/* ── Background grid texture ─────────────────────────── */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: "linear-gradient(#0A2540 1px, transparent 1px), linear-gradient(to right, #0A2540 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-360 mx-auto px-6 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-[1fr_1.1fr] min-h-screen gap-0">

          {/* ── LEFT: Text column ──────────────────────────────── */}
          <div className="flex flex-col justify-center py-24 lg:py-0 pr-0 lg:pr-16 xl:pr-20">

            {/* Eyebrow pill */}
            {/* <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 w-fit mb-8"
            >
              <span className="flex items-center gap-1.5 text-xs font-semibold text-accent tracking-widest uppercase">
                <Shield className="w-3.5 h-3.5" aria-hidden="true" />
                MahaRERA Reg. {COMPANY.mahaRera}
              </span>
              <span className="w-px h-3 bg-neutral-300" aria-hidden="true" />
              <span className="text-xs text-neutral-500 tracking-widest uppercase">Est. {COMPANY.yearFounded}</span>
            </motion.div> */}

            {/* Main headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              <h1 className="font-display font-bold leading-[1.05] tracking-tight text-primary mb-6"
                  style={{ fontSize: "clamp(2.6rem, 4.5vw + 0.5rem, 5rem)" }}>
                Building Trust.<br />
                <span className="text-neutral-400 font-normal italic">Developing Land.</span><br />
                Delivering Value.
              </h1>
            </motion.div>

            <motion.p
              className="text-base lg:text-lg text-neutral-600 leading-relaxed mb-10 max-w-[480px]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              Real estate builder and land advisory firm serving buyers, NRIs, and investors across
              Vasai, Mumbai, and Pune — all projects registered with MahaRERA prior to any marketing activity.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap items-center gap-3 mb-14"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all text-sm tracking-wide shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-neutral-200 text-neutral-700 font-semibold rounded-full hover:border-primary hover:text-primary transition-all text-sm"
              >
                Schedule Consultation
              </Link>
            </motion.div>

            {/* Mini stats row */}
            <motion.div
              className="flex items-center gap-6 pt-8 border-t border-neutral-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
            >
              {HERO_STATS.map(({ value, label }) => (
                <div key={label}>
                  <div className="font-display font-bold text-2xl text-primary leading-none">{value}</div>
                  <div className="text-xs text-neutral-500 mt-1">{label}</div>
                </div>
              ))}
              <div className="ml-auto hidden sm:flex items-center gap-1.5 text-xs text-neutral-500">
                <Phone className="w-3 h-3" aria-hidden="true" />
                <a href={`tel:${COMPANY.phone}`} className="hover:text-primary transition-colors font-medium">
                  {COMPANY.phone}
                </a>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Image column ────────────────────────────── */}
          <div className="relative hidden lg:flex items-stretch overflow-hidden">
            {/* Parallax image */}
            <motion.div className="absolute inset-0 scale-[1.1]" style={{ y: imgY }}>
              <Image
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=85"
                alt="Aerial view of emerging real estate development in the Mumbai Metropolitan Region"
                fill
                priority
                className="object-cover"
                sizes="55vw"
                quality={90}
              />
            </motion.div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-linear-to-br from-primary/40 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-primary/60 to-transparent" />

            {/* Location chips */}
            <div className="absolute top-10 left-8 flex flex-col gap-2">
              {["Vasai-Virar", "Mumbai MMR", "Pune"].map((city, i) => (
                <motion.div
                  key={city}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  <MapPin className="w-3 h-3 text-accent" aria-hidden="true" />
                  {city}
                </motion.div>
              ))}
            </div>

            {/* Floating project card */}
            <motion.div
              className="absolute bottom-12 left-8 right-8"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <div className="bg-white/12 backdrop-blur-xl border border-white/20 rounded-2xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-white/60 text-[10px] font-semibold uppercase tracking-widest mb-1">
                      Latest Project
                    </div>
                    <div className="text-white font-display font-bold text-lg leading-tight">
                      WENSBRIDGE Meadows
                    </div>
                    <div className="text-white/70 text-xs mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      Vasai West, Palghar
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-accent text-primary mt-0.5">
                    Upcoming
                  </span>
                </div>
                <div className="flex items-center gap-4 pt-3 border-t border-white/15">
                  <div>
                    <div className="text-white/50 text-[10px]">Plots</div>
                    <div className="text-white text-sm font-semibold">48 Units</div>
                  </div>
                  {/* <div>
                    <div className="text-white/50 text-[10px]">RERA No.</div>
                    <div className="text-white text-sm font-mono font-semibold">P51700000001</div>
                  </div> */}
                  <Link
                    href="/projects/wensbridge-meadows-vasai"
                    className="ml-auto flex items-center gap-1 text-xs font-semibold text-accent hover:text-white transition-colors"
                    aria-label="View WENSBRIDGE Meadows project"
                  >
                    View <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
