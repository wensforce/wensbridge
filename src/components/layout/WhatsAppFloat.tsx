"use client";

import { useState, useEffect } from "react";
import { COMPANY } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || COMPANY.whatsapp.replace("+", "");
  const message  = encodeURIComponent(
    "Hello, I'd like to learn more about Wensbridge's projects and services.",
  );
  const href = `https://wa.me/${waNumber}?text=${message}`;

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={cn(
        "fixed bottom-6 right-5 z-50 flex items-center gap-2 group transition-all duration-500",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none",
      )}
    >
      {/* Tooltip */}
      <span className="hidden sm:block bg-white text-neutral-700 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md border border-neutral-100 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* Button */}
      <div className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bc5a] shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 flex items-center justify-center"
           style={{ width: "52px", height: "52px" }}>
        {/* WhatsApp SVG icon */}
        <svg
          viewBox="0 0 24 24"
          fill="white"
          className="w-6 h-6"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.13.558 4.13 1.534 5.865L.054 23.454a.75.75 0 00.918.918l5.635-1.476A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22.5c-1.934 0-3.75-.518-5.31-1.425l-.38-.222-3.944 1.033 1.053-3.832-.245-.397A10.455 10.455 0 011.5 12C1.5 6.21 6.21 1.5 12 1.5S22.5 6.21 22.5 12 17.79 22.5 12 22.5z" />
        </svg>
      </div>
    </a>
  );
}
