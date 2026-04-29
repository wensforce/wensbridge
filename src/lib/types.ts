import type { PROJECT_STATUSES, PROJECT_TYPES, PROJECT_CITIES, INSIGHT_CATEGORIES } from "./constants";

/* ── Project ────────────────────────────────────────────────────── */
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];
export type ProjectType   = (typeof PROJECT_TYPES)[number];
export type ProjectCity   = (typeof PROJECT_CITIES)[number];

export interface ProjectAmenity {
  icon:  string;
  label: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  slug:           string;
  title:          string;
  location:       string;
  city:           ProjectCity;
  type:           ProjectType;
  status:         ProjectStatus;
  reraNo:         string;
  heroImage:      string;
  thumbnailImage: string;
  tagline:        string;
  description:    string;
  priceRange:     string;
  area:           string;
  totalUnits:     number;
  possession:     string;
  amenities:      ProjectAmenity[];
  specs:          ProjectSpec[];
  landmarks:      string[];
  publishedAt:    string;
  updatedAt:      string;
}

/* ── Insight (Blog Post) ────────────────────────────────────────── */
export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export interface InsightAuthor {
  name:   string;
  role:   string;
  avatar: string;
}

export interface Insight {
  slug:        string;
  title:       string;
  excerpt:     string;
  category:    InsightCategory;
  coverImage:  string;
  author:      InsightAuthor;
  publishedAt: string;
  updatedAt:   string;
  readingTime: string;
  tags:        string[];
  content?:    string; // MDX content (loaded separately)
}

/* ── Location ────────────────────────────────────────────────────── */
export interface LocationHighlight {
  icon:  string;
  title: string;
  value: string;
}

export interface Location {
  slug:        string;
  name:        string;
  tagline:     string;
  description: string;
  heroImage:   string;
  mapUrl:      string;
  highlights:  LocationHighlight[];
  areas:       string[];
  content?:    string; // MDX content (loaded separately)
}

/* ── Service ─────────────────────────────────────────────────────── */
export interface ServiceStep {
  step:        number;
  title:       string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer:   string;
}

export interface Service {
  slug:        string;
  title:       string;
  tagline:     string;
  description: string;
  heroImage:   string;
  icon:        string;
  steps:       ServiceStep[];
  deliverables: string[];
  faqs:        ServiceFAQ[];
}

/* ── Contact Form ────────────────────────────────────────────────── */
export interface ContactFormData {
  name:     string;
  phone:    string;
  email:    string;
  city:     string;
  interest: string;
  message:  string;
}

/* ── Newsletter Form ─────────────────────────────────────────────── */
export interface NewsletterFormData {
  email: string;
  name?: string;
}

/* ── SEO ─────────────────────────────────────────────────────────── */
export interface PageSEO {
  title:       string;
  description: string;
  keywords?:   string[];
  canonical?:  string;
  ogImage?:    string;
  noIndex?:    boolean;
}
