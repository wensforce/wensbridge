"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { NAV_LINKS, COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu]     = useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-[0_1px_8px_0_rgb(0,0,0,0.06)]"
          : "bg-white border-b border-neutral-100",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
            aria-label={`${COMPANY.name} — Home`}
          >
            <Image
              src="/wensbridge-logo.png"
              alt="WENSBRIDGE"
              width={48}
              height={48}
              className="w-12 h-12 shrink-0"
              priority
            />
            <div className="leading-none">
              <div className="font-logo uppercase text-[25px] text-black tracking-tight">
                WENSBRIDGE
              </div>
              {/* <div className="text-[9px] text-neutral-500 tracking-widest uppercase">
                International
              </div> */}
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              const hasChildren = "children" in link && link.children;

              if (hasChildren) {
                return (
                  <div key={link.href} className="relative">
                    <button
                      className={cn(
                        "flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        isActive
                          ? "text-primary"
                          : "text-neutral-600 hover:text-primary hover:bg-neutral-50",
                      )}
                      onClick={() =>
                        setMegaMenu((prev) =>
                          prev === link.href ? null : link.href,
                        )
                      }
                      aria-expanded={megaMenu === link.href}
                      aria-haspopup="true"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "w-3.5 h-3.5 transition-transform duration-200",
                          megaMenu === link.href && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Dropdown */}
                    {megaMenu === link.href && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-xl border border-neutral-200 shadow-[var(--shadow-dropdown)] py-2 z-50">
                        {"children" in link &&
                          link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-neutral-700 hover:text-primary hover:bg-neutral-50 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-neutral-600 hover:text-primary hover:bg-neutral-50",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-primary transition-colors"
              aria-label={`Call us: ${COMPANY.phone}`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-medium">{COMPANY.phone}</span>
            </a>
            <Link
              href="/contact"
              className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Schedule Consultation
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-neutral-600 hover:text-primary hover:bg-neutral-50 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          "lg:hidden fixed inset-0 z-40 transition-opacity duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Panel */}
        <nav
          className={cn(
            "absolute top-0 right-0 h-full w-72 bg-white shadow-2xl flex flex-col transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
            <span className="font-display font-bold text-sm text-primary">
              WENSBRIDGE
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1.5 rounded-md text-neutral-500 hover:text-primary"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto flex-1 py-4 px-3">
            {NAV_LINKS.map((link) => {
              const hasChildren = "children" in link && link.children;
              if (hasChildren) {
                return (
                  <div key={link.href} className="mb-1">
                    <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                      {link.label}
                    </div>
                    {"children" in link &&
                      link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-6 py-2 text-sm text-neutral-700 hover:text-primary hover:bg-neutral-50 rounded-md transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2.5 text-sm font-medium text-neutral-700 hover:text-primary hover:bg-neutral-50 rounded-md transition-colors mb-0.5"
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="px-4 py-5 border-t border-neutral-100 space-y-3">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-2 text-sm text-neutral-600 hover:text-primary"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {COMPANY.phone}
            </a>
            <Link
              href="/contact"
              className="block w-full py-2.5 bg-primary text-white text-sm font-semibold rounded-lg text-center hover:bg-primary-dark transition-colors"
            >
              Schedule Consultation
            </Link>
          </div>
        </nav>
      </div>

      {/* Close mega-menu on outside click */}
      {megaMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setMegaMenu(null)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
