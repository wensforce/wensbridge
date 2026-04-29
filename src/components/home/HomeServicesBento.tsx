import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/data";

export function HomeServicesBento() {
  const [plotted, land, title, nri, society] = SERVICES;

  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="services-bento-heading">
      <div className="max-w-360 mx-auto px-6 lg:px-12 xl:px-16">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-4">What We Do</p>
            <h2
              id="services-bento-heading"
              className="font-display font-bold text-primary leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
            >
              Full-spectrum real estate<br />
              <span className="text-neutral-400 font-normal italic">advisory &amp; development</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors border border-neutral-200 rounded-full px-5 py-2.5 hover:border-primary/30"
          >
            View all services <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Row 1 — Large: Plotted Developments */}
          <Link
            href={`/services/${plotted.slug}`}
            className="lg:col-span-2 relative overflow-hidden rounded-2xl min-h-100 group block"
          >
            <Image
              src={plotted.heroImage}
              alt={plotted.title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/30 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="text-accent text-[10px] font-bold uppercase tracking-[0.15em] mb-2">Featured Service</span>
              <h3 className="font-display font-bold text-2xl text-white mb-2">{plotted.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-5 max-w-sm">{plotted.tagline}</p>
              <span className="w-fit flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
                Explore <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Row 1 — NRI Services: dark card */}
          <Link
            href={`/services/${nri.slug}`}
            className="relative overflow-hidden rounded-2xl min-h-100 group block bg-primary"
          >
            <div className="absolute inset-0 opacity-15">
              <Image src={nri.heroImage} alt="" fill sizes="33vw" className="object-cover" aria-hidden="true" />
            </div>
            <div className="absolute inset-0 p-7 flex flex-col justify-between">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <span className="text-accent text-lg" aria-hidden="true">✈</span>
              </div>
              <div>
                <span className="text-accent text-[10px] font-bold uppercase tracking-[0.15em] mb-2 block">For NRIs</span>
                <h3 className="font-display font-bold text-xl text-white mb-2">{nri.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-5">{nri.tagline}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent group-hover:gap-3 transition-all">
                  Learn more <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>

          {/* Row 2 — Three smaller cards */}
          {[land, title, society].map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group bg-white rounded-2xl border border-neutral-200 p-7 hover:border-primary/20 hover:shadow-lg transition-all min-h-45 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display font-bold text-lg text-primary mb-2 group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2">{service.tagline}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:text-accent transition-colors mt-5">
                Learn more <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 lg:hidden text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            View all services <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
