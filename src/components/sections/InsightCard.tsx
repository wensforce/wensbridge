import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import type { Insight } from "@/lib/types";

const CATEGORY_STYLES: Record<string, string> = {
  "Investment Guides": "bg-primary/8 text-primary",
  "Market Reports":    "bg-blue-50 text-blue-700",
  "Legal & Compliance":"bg-amber-50 text-amber-700",
  "Buyer's Tips":      "bg-green-50 text-green-700",
};

interface InsightCardProps {
  insight:    Insight;
  className?: string;
  variant?:   "default" | "horizontal";
}

export function InsightCard({ insight, className, variant = "default" }: InsightCardProps) {
  if (variant === "horizontal") {
    return (
      <article
        className={cn(
          "group flex gap-4 bg-white rounded-2xl border border-neutral-200 overflow-hidden p-4",
          "hover:border-primary/20 hover:shadow-lg transition-all duration-200",
          className,
        )}
      >
        <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-neutral-100">
          <Image
            src={insight.coverImage}
            alt={insight.title}
            fill
            className="object-cover group-hover:scale-[1.05] transition-transform duration-500"
            sizes="96px"
          />
        </div>
        <div className="flex flex-col justify-center min-w-0">
          <span
            className={cn(
              "text-[10px] font-semibold px-2 py-0.5 rounded-full w-fit mb-1.5",
              CATEGORY_STYLES[insight.category] ?? "bg-neutral-100 text-neutral-600",
            )}
            style={insight.category === "Investment Guides" ? { background: "rgba(10,37,64,0.06)" } : undefined}
          >
            {insight.category}
          </span>
          <h3 className="font-semibold text-sm text-primary line-clamp-2 leading-snug mb-1 group-hover:text-accent transition-colors">
            {insight.title}
          </h3>
          <div className="flex items-center gap-2 text-[10px] text-neutral-400">
            <Clock className="w-3 h-3" aria-hidden="true" />
            <span>{insight.readingTime}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group bg-white rounded-2xl border border-neutral-200 overflow-hidden",
        "hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-300",
        className,
      )}
    >
      {/* Cover image */}
      <div className="relative h-52 bg-neutral-100 overflow-hidden">
        <Image
          src={insight.coverImage}
          alt={insight.title}
          fill
          className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              "text-xs font-semibold px-2.5 py-1 rounded-full",
              CATEGORY_STYLES[insight.category] ?? "bg-white/90 text-neutral-700",
            )}
            style={insight.category === "Investment Guides" ? { background: "rgba(10,37,64,0.08)" } : undefined}
          >
            {insight.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-neutral-400 mb-3">
          <Clock className="w-3 h-3" aria-hidden="true" />
          <span>{insight.readingTime}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={insight.publishedAt}>{formatDate(insight.publishedAt)}</time>
        </div>

        <h3 className="font-display font-bold text-base text-primary leading-snug mb-2 group-hover:text-accent transition-colors line-clamp-2">
          {insight.title}
        </h3>
        <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-2">
          {insight.excerpt}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
          <div className="flex items-center gap-2">
            <div className="relative w-6 h-6 rounded-full overflow-hidden bg-neutral-200 shrink-0">
              <Image
                src={insight.author.avatar}
                alt={insight.author.name}
                fill
                className="object-cover"
                sizes="24px"
              />
            </div>
            <span className="text-xs text-neutral-500">{insight.author.name}</span>
          </div>
          <Link
            href={`/insights/${insight.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            aria-label={`Read: ${insight.title}`}
          >
            Read
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
