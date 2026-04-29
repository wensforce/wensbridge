import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Location } from "@/lib/types";

interface LocationCardProps {
  location:   Pick<Location, "slug" | "name" | "tagline" | "heroImage" | "areas">;
  className?: string;
}

export function LocationCard({ location, className }: LocationCardProps) {
  return (
    <article
      className={cn(
        "group relative rounded-xl overflow-hidden h-72",
        "hover:shadow-[var(--shadow-card-hover)] transition-all duration-300",
        className,
      )}
    >
      {/* Background image */}
      <Image
        src={location.heroImage}
        alt={`Real estate and property investment in ${location.name}, Maharashtra`}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 gradient-overlay" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <div className="flex items-center gap-1.5 text-white/70 text-xs mb-2">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{location.areas.slice(0, 3).join(", ")}{location.areas.length > 3 ? " & more" : ""}</span>
        </div>
        <h3 className="font-display font-bold text-2xl text-white mb-1">{location.name}</h3>
        <p className="text-sm text-white/75 leading-relaxed mb-4 line-clamp-2">
          {location.tagline}
        </p>
        <Link
          href={`/locations/${location.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          aria-label={`Explore real estate in ${location.name}`}
        >
          Explore {location.name}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
