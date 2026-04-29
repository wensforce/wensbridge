import type { Metadata } from "next";
import { COMPANY } from "./constants";
import { absoluteUrl } from "./utils";

interface BuildMetadataOptions {
  title:        string;
  description:  string;
  keywords?:    string[];
  canonical?:   string;
  ogImage?:     string;
  noIndex?:     boolean;
  type?:        "website" | "article";
  publishedAt?: string;
  updatedAt?:   string;
}

export function buildMetadata({
  title,
  description,
  keywords,
  canonical,
  ogImage,
  noIndex = false,
  type = "website",
  publishedAt,
  updatedAt,
}: BuildMetadataOptions): Metadata {
  const pageTitle  = `${title} | ${COMPANY.shortName}`;
  const canonicalUrl = canonical ? absoluteUrl(canonical) : undefined;
  const imageUrl   = ogImage ?? absoluteUrl("/og/default.png");

  return {
    title: pageTitle,
    description,
    keywords: keywords?.join(", "),
    metadataBase: new URL(COMPANY.siteUrl),
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      title: pageTitle,
      description,
      url:   canonicalUrl ?? COMPANY.siteUrl,
      siteName: COMPANY.name,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
      locale: "en_IN",
      type,
      ...(type === "article" && {
        publishedTime: publishedAt,
        modifiedTime:  updatedAt,
      }),
    },
    twitter: {
      card:        "summary_large_image",
      title:       pageTitle,
      description,
      images:      [imageUrl],
    },
    other: {
      "google-site-verification": process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
    },
  };
}

export const DEFAULT_KEYWORDS = [
  "real estate builders in Vasai",
  "plotted development Vasai Virar",
  "land for sale Vasai West",
  "property developers Mumbai",
  "real estate investment Pune",
  "NRI property services Mumbai",
  "land advisory Vasai Palghar",
  "premium plots Mumbai Pune",
  "Wensbridge International",
  "MahaRERA registered developer",
];
