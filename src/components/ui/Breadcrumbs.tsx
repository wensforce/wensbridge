import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  const all = [{ name: "Home", href: "/" }, ...items];

  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav
        aria-label="Breadcrumb"
        className={`flex items-center gap-1.5 text-sm text-neutral-500 ${className}`}
      >
        {all.map((item, index) => {
          const isLast = index === all.length - 1;
          return (
            <span key={item.href} className="flex items-center gap-1.5">
              {index === 0 && (
                <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className="text-neutral-700 font-medium truncate max-w-[200px]"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-primary transition-colors"
                >
                  {item.name}
                </Link>
              )}
              {!isLast && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-neutral-300 shrink-0"
                  aria-hidden="true"
                />
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
