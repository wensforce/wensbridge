import { COMPANY } from "@/lib/constants";

const STATS = [
  { value: "2025", label: "Incorporated",        detail: "Mumbai, Maharashtra" },
  { value: "3",    label: "Cities Served",       detail: "Vasai · Mumbai · Pune" },
  { value: "15+", label: "Years\u2019 Experience", detail: "Director\u2019s prior professional roles" },
  { value: "3",    label: "Active Assignments",  detail: "Vasai · Mumbai · Pune" },
];

export function HomeStatsBar() {
  return (
    <section className="bg-primary py-20 lg:py-28" aria-label="Company statistics">
      <div className="max-w-360 mx-auto px-6 lg:px-12 xl:px-16">

        {/* Large stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16 pb-16 border-b border-white/10">
          {STATS.map(({ value, label, detail }) => (
            <div key={label}>
              <div
                className="font-display font-bold text-white leading-none mb-3"
                style={{ fontSize: "clamp(3rem, 5vw, 5.5rem)" }}
              >
                {value}
              </div>
              <div className="text-accent text-sm font-semibold mb-1">{label}</div>
              <div className="text-white/40 text-xs">{detail}</div>
            </div>
          ))}
        </div>

        {/* Quote strip */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-end">
          <blockquote className="max-w-3xl">
            <p className="font-display text-xl lg:text-2xl text-white/80 leading-relaxed italic mb-5">
              &ldquo;We grow at the pace of quality projects — not sales targets. This keeps our
              advisory standard consistent across every engagement.&rdquo;
            </p>
            <footer className="flex items-center gap-3">
              <div className="w-px h-6 bg-accent" aria-hidden="true" />
              <cite className="not-italic text-white/50 text-sm">{COMPANY.name}</cite>
            </footer>
          </blockquote>

          {/* Trust badges */}
          {/* <div className="hidden lg:flex flex-col gap-3">
            {[
              { label: "MahaRERA", value: COMPANY.mahaRera },
              { label: "Member",   value: COMPANY.credai    },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 min-w-64">
                <div className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider">{label}</div>
                  <div className="text-white text-xs font-semibold font-mono">{value}</div>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}
