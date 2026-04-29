import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { CTASection } from "@/components/sections/CTASection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = buildMetadata({
  title: "Projects — Plotted Developments & Residential Projects in Maharashtra",
  description:
    "Browse Wensbridge International's MahaRERA-registered plotted developments and residential projects across Vasai, Mumbai, and Pune. All projects are RERA-registered and title-verified.",
  keywords: ["plotted development Vasai", "residential projects Virar", "NA plots Pune", "RERA registered projects Maharashtra"],
  canonical: "/projects",
});

export default function ProjectsPage() {
  const byStatus = {
    Ongoing:   PROJECTS.filter((p) => p.status === "Ongoing"),
    Upcoming:  PROJECTS.filter((p) => p.status === "Upcoming"),
    Delivered: PROJECTS.filter((p) => p.status === "Delivered"),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Projects", href: "/projects" }])} />

      <Hero
        headline="Our Projects"
        subheadline="MahaRERA-registered plotted developments and residential projects across Vasai and Pune. All projects undergo title diligence before marketing commences."
        imageSrc="https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1400&q=80"
        imageAlt="Aerial view of a plotted development layout in Maharashtra"
        variant="minimal"
        badge="MahaRERA Registered · Title Verified"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Breadcrumbs items={[{ name: "Projects", href: "/projects" }]} />
      </div>

      <section className="py-16 lg:py-24" aria-label="Projects listing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* RERA Disclosure */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-10 text-sm text-amber-800">
            <strong>RERA Disclosure:</strong> All projects listed are registered with MahaRERA. Buyers are advised to independently verify registration details, pricing, and project status at{" "}
            <a
              href="https://maharera.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold"
            >
              maharera.mahaonline.gov.in
            </a>{" "}
            before making any purchase decision. Pricing disclosed is indicative — legally binding pricing as per RERA registration applies.
          </div>

          {/* All projects grid */}
          {PROJECTS.length > 0 ? (
            <div className="space-y-12">
              {(["Ongoing", "Upcoming", "Delivered"] as const).map((status) => {
                const group = byStatus[status];
                if (group.length === 0) return null;
                return (
                  <div key={status}>
                    <h2 className="font-display font-bold text-2xl text-primary mb-6">
                      {status} Projects
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {group.map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-neutral-500">No projects found. Check back soon.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        headline="Looking for a Specific Type of Property?"
        subheadline="Tell us your requirements — city, budget, and property type — and we'll match you with suitable options from our pipeline and partner network."
        primaryCta={{ label: "Discuss Requirements", href: "/contact" }}
        variant="neutral"
      />
    </>
  );
}
