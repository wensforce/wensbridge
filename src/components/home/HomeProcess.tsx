"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    num:   "01",
    title: "Initial Consultation",
    desc:  "We understand your requirements, budget, and investment objectives in a structured discussion.",
  },
  {
    num:   "02",
    title: "Property Identification",
    desc:  "Our team shortlists suitable projects or land parcels matching your specific criteria.",
  },
  {
    num:   "03",
    title: "Due Diligence",
    desc:  "Thorough title verification, RERA check, and full regulatory compliance review.",
  },
  {
    num:   "04",
    title: "Transaction Support",
    desc:  "End-to-end assistance through agreement, stamp duty computation, and registration.",
  },
  {
    num:   "05",
    title: "Post-Handover",
    desc:  "Documentation support, mutation assistance, and ongoing advisory as needed.",
  },
];

export function HomeProcess() {
  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="process-modern-heading">
      <div className="max-w-360 mx-auto px-6 lg:px-12 xl:px-16">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-4">How It Works</p>
            <h2
              id="process-modern-heading"
              className="font-display font-bold text-primary leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
            >
              From inquiry<br />
              <span className="text-neutral-400 font-normal italic">to possession</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-white bg-primary hover:bg-primary-dark transition-colors rounded-full px-6 py-3"
          >
            Schedule a call <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Horizontal connector line — desktop only */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-neutral-200" aria-hidden="true" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
            {STEPS.map(({ num, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="relative"
              >
                {/* Step circle */}
                <div className="relative z-10 w-16 h-16 rounded-full border-2 border-neutral-200 bg-white flex items-center justify-center mb-6">
                  <span className="font-display font-bold text-lg text-accent">{num}</span>
                </div>
                <h3 className="font-display font-bold text-primary mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="mt-12 lg:hidden text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-primary rounded-full px-6 py-3"
          >
            Schedule a call <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
