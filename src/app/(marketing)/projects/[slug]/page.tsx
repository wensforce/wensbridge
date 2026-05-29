import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, CheckCircle, Shield } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, projectProductSchema } from "@/lib/schema";
import { CTASection } from "@/components/sections/CTASection";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return buildMetadata({
    title:       `${project.title} — ${project.type} in ${project.location}`,
    description: project.description.slice(0, 158),
    keywords:    [project.title, `${project.type} ${project.city}`, `plots ${project.city}`, "RERA registered"],
    canonical:   `/projects/${slug}`,
  });
}

const STATUS_BADGE: Record<string, string> = {
  Ongoing:     "bg-green-50 text-green-700 border-green-200",
  Upcoming:    "bg-amber-50 text-amber-700 border-amber-200",
  Delivered:   "bg-neutral-100 text-neutral-600 border-neutral-200",
  Prospective: "bg-blue-50 text-blue-700 border-blue-200",
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const breadcrumbs = [
    { name: "Projects", href: "/projects" },
    { name: project.title, href: `/projects/${slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={projectProductSchema(project)} />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[380px] overflow-hidden" aria-label={`${project.title} hero`}>
        <Image
          src={project.heroImage}
          alt={`${project.title} — ${project.type} development in ${project.location}`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 gradient-overlay" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_BADGE[project.status]}`}>
                {project.status}
              </span>
              <span className="text-xs text-white/70 font-medium px-2.5 py-1 bg-white/10 rounded-full">
                {project.type}
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl lg:text-4xl text-white mb-2">
              {project.title}
            </h1>
            <div className="flex items-center gap-1.5 text-white/80 text-sm">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {project.location}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Main content */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">

            {/* Left — Details */}
            <div className="lg:col-span-2 space-y-10">

              {/* RERA banner */}
              {/* <div className="flex items-center gap-3 bg-neutral-50 border border-neutral-200 rounded-xl px-5 py-4">
                <Shield className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-neutral-500 uppercase tracking-wider">MahaRERA Registration No.</div>
                  <div className="font-mono font-semibold text-primary">{project.reraNo}</div>
                </div>
                <a
                  href="https://maharera.mahaonline.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-xs text-primary underline hover:text-accent transition-colors shrink-0"
                  aria-label="Verify on MahaRERA portal"
                >
                  Verify on MahaRERA ↗
                </a>
              </div> */}

              {/* Description */}
              <div>
                <h2 className="font-display font-bold text-xl text-primary mb-4">About the Project</h2>
                <p className="text-neutral-600 leading-relaxed">{project.description}</p>
              </div>

              {/* Specs */}
              <div>
                <h2 className="font-display font-bold text-xl text-primary mb-5">Project Specifications</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.specs.map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center px-4 py-3 rounded-lg bg-neutral-50 border border-neutral-200">
                      <span className="text-sm text-neutral-500">{label}</span>
                      <span className="text-sm font-semibold text-primary">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="font-display font-bold text-xl text-primary mb-5">Amenities & Features</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {project.amenities.map(({ label }) => (
                    <div key={label} className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200">
                      <CheckCircle className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                      <span className="text-sm text-neutral-700">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Landmarks */}
              <div>
                <h2 className="font-display font-bold text-xl text-primary mb-5">Connectivity & Nearby</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {project.landmarks.map((landmark) => (
                    <li key={landmark} className="flex items-center gap-2 text-sm text-neutral-600">
                      <MapPin className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                      {landmark}
                    </li>
                  ))}
                </ul>
              </div>

              {/* RERA price disclosure */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800">
                <strong>Pricing Disclosure:</strong> {project.priceRange}. This is an indicative range only.
                {project.reraNo
                  ? ` Legally binding pricing as per MahaRERA registration (Reg. No. ${project.reraNo}) applies.`
                  : " Final pricing will be as per RERA-registered schedule of rates once registration is obtained before launch."}
                All pricing is subject to stamp duty, registration charges, and applicable taxes.
              </div>
            </div>

            {/* Right — Inquiry form */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white rounded-xl border border-neutral-200 shadow-[var(--shadow-card)] p-6">
                <h2 className="font-display font-bold text-lg text-primary mb-1">
                  Enquire About This Project
                </h2>
                <p className="text-sm text-neutral-500 mb-5">
                  Our team will contact you within one business day.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Interested in Similar Projects?"
        subheadline="Browse our full portfolio or speak with our team about upcoming projects in your preferred location."
        primaryCta={{ label: "View All Projects", href: "/projects" }}
        secondaryCta={{ label: "Schedule Advisory Call", href: "/contact" }}
        variant="neutral"
      />
    </>
  );
}
