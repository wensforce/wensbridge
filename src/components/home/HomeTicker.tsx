"use client";

const ITEMS = [
  "Since 2019: Mumbai, Maharashtra",
  "15+ Years of Director\u2019s Experience",
  "Director\u2019s Advisory: 100+ Engagements",
  "Title-First Approach",
  "3 Cities Covered",
  "NRI-Friendly Process",
  "Independent Advisory",
  "Clear Title Guaranteed",
  "Transparent Pricing",
];

export function HomeTicker() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="bg-primary overflow-hidden py-3.5">
      <style>{`
        @keyframes ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker-scroll 50s linear infinite;
          display: flex;
          width: max-content;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="text-white/55 text-[11px] font-semibold tracking-[0.14em] uppercase px-8 whitespace-nowrap">
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-accent/50 shrink-0" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
