import Link from "next/link";
import { ArrowRight, Map, Compass, FileCheck, Globe, Building } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/types";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  map:          Map,
  compass:      Compass,
  "file-check": FileCheck,
  globe:        Globe,
  building:     Building,
};

interface ServiceCardProps {
  service:    Pick<Service, "slug" | "title" | "tagline" | "icon">;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon] ?? Map;

  return (
    <article
      className={cn(
        "group relative bg-white rounded-2xl border border-neutral-200 p-7 overflow-hidden",
        "hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300",
        className,
      )}
    >
      {/* Decorative accent corner */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-bl-[3rem] bg-accent/5 group-hover:bg-accent/10 transition-colors duration-500"
        aria-hidden="true"
      />

      <div className="relative">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300"
          style={{ background: "rgba(10,37,64,0.06)" }}
        >
          <Icon
            className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300"
            aria-hidden="true"
          />
        </div>

        <h3 className="font-display font-bold text-xl text-primary mb-2">{service.title}</h3>
        <p className="text-sm text-neutral-600 leading-relaxed mb-6">{service.tagline}</p>

        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn more
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
