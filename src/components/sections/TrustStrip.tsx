import { MapPin } from "lucide-react";
import { COMPANY } from "@/lib/constants";

const stats = [
  {
    icon: MapPin,
    label: "Cities Served",
    value: COMPANY.citiesServed.join(", "),
  },
];

interface TrustStripProps {
  variant?: "light" | "dark";
}

export function TrustStrip({ variant = "light" }: TrustStripProps) {
  const bg  = variant === "dark" ? "bg-primary" : "bg-neutral-50 border-y border-neutral-200";
  const text = variant === "dark" ? "text-white/80" : "text-neutral-600";
  const label = variant === "dark" ? "text-white/50" : "text-neutral-400";

  return (
    <section aria-label="Company credentials" className={`py-4 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {stats.map(({ icon: Icon, label: lbl, value }) => (
            <div key={lbl} className="flex items-center gap-2">
              <Icon className={`w-4 h-4 shrink-0 ${label}`} aria-hidden="true" />
              <span className={`text-xs ${label}`}>{lbl}:</span>
              <span className={`text-xs font-semibold ${text}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
