import { COMPANY, OFFICES } from "./constants";
import type { Project, Insight } from "./types";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "RealEstateAgent"],
    name:    COMPANY.name,
    url:     COMPANY.siteUrl,
    logo:    `${COMPANY.siteUrl}/images/logo.png`,
    description: COMPANY.description,
    foundingDate: String(COMPANY.yearFounded),
    contactPoint: {
      "@type": "ContactPoint",
      telephone:   COMPANY.phone,
      email:       COMPANY.email,
      contactType: "customer service",
      areaServed:  ["Vasai", "Mumbai", "Pune"],
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
    address: {
      "@type":           "PostalAddress",
      streetAddress:     "Fort Business Centre, Fort",
      addressLocality:   "Mumbai",
      addressRegion:     "Maharashtra",
      postalCode:        "400001",
      addressCountry:    "IN",
    },
    sameAs: [
      `https://linkedin.com/company/wensbridge`,
      `https://instagram.com/wensbridge`,
    ],
  };
}

export function localBusinessSchema(officeIndex: 0 | 1 = 0) {
  const office = OFFICES[officeIndex];
  return {
    "@context": "https://schema.org",
    "@type":    "RealEstateAgent",
    name:       COMPANY.name,
    url:        COMPANY.siteUrl,
    telephone:  office.phone,
    email:      office.email,
    address: {
      "@type":        "PostalAddress",
      streetAddress:  office.address,
      addressLocality: office.city,
      addressRegion:  "Maharashtra",
      addressCountry: "IN",
    },
    geo: {
      "@type":    "GeoCoordinates",
      latitude:   office.lat,
      longitude:  office.lng,
    },
    openingHoursSpecification: {
      "@type":      "OpeningHoursSpecification",
      dayOfWeek:    ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      opens:        "10:00",
      closes:       "19:00",
    },
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; href: string }>,
  siteUrl: string = COMPANY.siteUrl,
) {
  return {
    "@context":        "https://schema.org",
    "@type":           "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type":   "ListItem",
      position:  index + 1,
      name:      item.name,
      item:      `${siteUrl}${item.href}`,
    })),
  };
}

export function articleSchema(post: Insight, siteUrl: string = COMPANY.siteUrl) {
  return {
    "@context":       "https://schema.org",
    "@type":          "Article",
    headline:         post.title,
    description:      post.excerpt,
    image:            post.coverImage,
    url:              `${siteUrl}/insights/${post.slug}`,
    datePublished:    post.publishedAt,
    dateModified:     post.updatedAt,
    author: {
      "@type": "Person",
      name:    post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name:    COMPANY.name,
      logo: {
        "@type": "ImageObject",
        url:     `${siteUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":   `${siteUrl}/insights/${post.slug}`,
    },
  };
}

export function projectProductSchema(project: Project, siteUrl: string = COMPANY.siteUrl) {
  return {
    "@context":   "https://schema.org",
    "@type":      "Product",
    name:         project.title,
    description:  project.description,
    image:        project.heroImage,
    url:          `${siteUrl}/projects/${project.slug}`,
    brand: {
      "@type": "Organization",
      name:    COMPANY.name,
    },
    offers: {
      "@type":           "AggregateOffer",
      priceCurrency:     "INR",
      description:       project.priceRange,
      availability:      "https://schema.org/InStock",
    },
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type":    "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type":          "Question",
      name:             faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text:    faq.answer,
      },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type":    "WebSite",
    name:       COMPANY.name,
    url:        COMPANY.siteUrl,
    potentialAction: {
      "@type":       "SearchAction",
      target:        `${COMPANY.siteUrl}/insights?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
