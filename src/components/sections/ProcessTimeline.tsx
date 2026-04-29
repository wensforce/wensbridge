"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface Step {
  step:        number;
  title:       string;
  description: string;
}

interface ProcessTimelineProps {
  steps:      Step[];
  className?: string;
}

export function ProcessTimeline({ steps, className = "" }: ProcessTimelineProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Connector line (desktop) */}
      <div
        className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-neutral-200"
        aria-hidden="true"
      />

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
        {steps.map((step, i) => (
          <motion.li
            key={step.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col"
          >
            {/* Step number bubble */}
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-display font-bold text-lg mb-4 shrink-0 ring-4 ring-white z-10">
              {step.step}
            </div>

            {/* Content */}
            <div>
              <h3 className="font-display font-bold text-base text-primary mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{step.description}</p>
            </div>

            {/* Mobile connector */}
            {i < steps.length - 1 && (
              <div
                className="lg:hidden absolute left-6 top-12 w-px h-8 bg-neutral-200"
                aria-hidden="true"
              />
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
