import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INSIGHTS } from "@/lib/data";

export function HomeInsights() {
  const [featured, second, third] = INSIGHTS;
  const secondary = [second, third].filter(Boolean);

  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="insights-editorial-heading">
      <div className="max-w-360 mx-auto px-6 lg:px-12 xl:px-16">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-4">Knowledge Centre</p>
            <h2
              id="insights-editorial-heading"
              className="font-display font-bold text-primary leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
            >
              Market Insights<br />
              <span className="text-neutral-400 font-normal italic">&amp; Research</span>
            </h2>
          </div>
          <Link
            href="/insights"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors border border-neutral-200 rounded-full px-5 py-2.5 hover:border-primary/30"
          >
            All articles <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-12">

          {/* Featured insight — large */}
          <Link href={`/insights/${featured.slug}`} className="group block">
            <div className="relative overflow-hidden rounded-2xl aspect-video mb-6">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/50 to-transparent" />
              <div className="absolute top-5 left-5">
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white text-primary uppercase tracking-wider">
                  {featured.category}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-neutral-400 mb-3">
              <time dateTime={featured.publishedAt}>{featured.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{featured.readingTime}</span>
            </div>
            <h3 className="font-display font-bold text-xl lg:text-2xl text-primary leading-tight mb-3 group-hover:text-accent transition-colors">
              {featured.title}
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed line-clamp-3">{featured.excerpt}</p>
          </Link>

          {/* Secondary insights stacked */}
          <div className="flex flex-col gap-6">
            {secondary.map((insight) => (
              <Link key={insight.slug} href={`/insights/${insight.slug}`} className="group flex gap-4 pb-6 border-b border-neutral-200 last:border-0">
                <div className="relative w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-neutral-100">
                  <Image
                    src={insight.coverImage}
                    alt={insight.title}
                    fill
                    sizes="96px"
                    className="object-cover group-hover:scale-[1.05] transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-accent mb-1.5 block">{insight.category}</span>
                  <h3 className="font-semibold text-sm text-primary leading-snug mb-1.5 line-clamp-2 group-hover:text-accent transition-colors">
                    {insight.title}
                  </h3>
                  <span className="text-xs text-neutral-400">{insight.readingTime}</span>
                </div>
              </Link>
            ))}

            <Link
              href="/insights"
              className="mt-2 flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              Browse all articles <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
