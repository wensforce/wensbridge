"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Shield } from "lucide-react";
import { PROJECTS } from "@/lib/data";

export function HomeProjectsShowcase() {
  const [featured, second, third] = PROJECTS;
  const smaller = [second, third].filter(Boolean);

  return (
    <section className="py-20 lg:py-28 bg-white" aria-labelledby="projects-showcase-heading">
      <div className="max-w-360 mx-auto px-6 lg:px-12 xl:px-16">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-4">Pipeline</p>
            <h2
              id="projects-showcase-heading"
              className="font-display font-bold text-primary leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
            >
              Current &amp; Upcoming<br />
              <span className="text-neutral-400 font-normal italic">RERA-registered projects</span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors border border-neutral-200 rounded-full px-5 py-2.5 hover:border-primary/30"
          >
            All projects <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">

          {/* Featured project — large left card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link href={`/projects/${featured.slug}`} className="relative block overflow-hidden rounded-2xl min-h-130 group">
              <Image
                src={featured.heroImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-primary/30 to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-accent text-primary uppercase tracking-wider">
                  {featured.status}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="text-white/60 text-xs uppercase tracking-widest mb-1">{featured.type}</div>
                <h3 className="font-display font-bold text-2xl lg:text-3xl text-white mb-1">{featured.title}</h3>
                <div className="flex items-center gap-1.5 text-white/70 text-sm mb-6">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {featured.location}
                </div>
                <div className="flex items-center gap-6 pt-4 border-t border-white/15">
                  <div>
                    <div className="text-white/50 text-[10px] mb-0.5">Units</div>
                    <div className="text-white font-semibold text-sm">{featured.totalUnits}</div>
                  </div>
                  <div>
                    <div className="text-white/50 text-[10px] mb-0.5">Possession</div>
                    <div className="text-white font-semibold text-sm">{featured.possession}</div>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 text-white/40 text-xs">
                    {featured.reraNo && (
                      <>
                        <Shield className="w-3 h-3" aria-hidden="true" />
                        {featured.reraNo}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Two smaller project cards stacked */}
          <div className="flex flex-col gap-4">
            {smaller.map((project, i) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
                className="flex-1"
              >
                <Link href={`/projects/${project.slug}`} className="relative block overflow-hidden rounded-2xl h-full min-h-62 group">
                  <Image
                    src={project.heroImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent text-primary uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display font-bold text-lg text-white mb-0.5">{project.title}</h3>
                    <div className="flex items-center gap-1 text-white/60 text-xs">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {project.location}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 lg:hidden text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            View all projects <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
