import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

const STATUS_STYLES: Record<Project["status"], string> = {
  Ongoing:     "bg-accent text-primary",
  Upcoming:    "bg-white/20 text-white border border-white/30",
  Delivered:   "bg-white/15 text-white/80 border border-white/20",
  Prospective: "bg-white/10 text-white/70 border border-white/20",
};

interface ProjectCardProps {
  project:    Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <article
      className={cn(
        "group relative rounded-2xl overflow-hidden min-h-80",
        "hover:shadow-2xl hover:shadow-primary/20 transition-shadow duration-300",
        className,
      )}
      aria-label={`${project.title} — ${project.status} ${project.type} project in ${project.location}`}
    >
      {/* Full-bleed image */}
      <Image
        src={project.thumbnailImage}
        alt={`${project.title} — ${project.type} development in ${project.location}`}
        fill
        className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-primary/92 via-primary/25 to-transparent" />

      {/* Status badge — top left */}
      <div className="absolute top-4 left-4">
        <span className={cn("text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider", STATUS_STYLES[project.status])}>
          {project.status}
        </span>
      </div>

      {/* Content — bottom overlay */}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <div className="text-white/55 text-[10px] uppercase tracking-widest mb-0.5">{project.type}</div>
        <div className="flex items-center gap-1 text-white/60 text-xs mb-1.5">
          <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
          {project.location}
        </div>
        <h3 className="font-display font-bold text-lg text-white mb-4 leading-snug">
          {project.title}
        </h3>

        <div className="flex items-center justify-between pt-3 border-t border-white/15">
          {/* <div className="flex items-center gap-1.5 text-white/40 text-[10px] font-mono">
            <Shield className="w-2.5 h-2.5" aria-hidden="true" />
            {project.reraNo}
          </div> */}
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            aria-label={`View details for ${project.title}`}
          >
            View details <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
