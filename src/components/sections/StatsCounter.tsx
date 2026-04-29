"use client";

import { useEffect, useRef, useState } from "react";

interface Stat {
  value:  number;
  suffix: string;
  label:  string;
  prefix?: string;
}

interface StatsCounterProps {
  stats: Stat[];
  className?: string;
}

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);

  return count;
}

function StatItem({ stat, animate }: { stat: Stat; animate: boolean }) {
  const count = useCountUp(stat.value, 1600, animate);
  return (
    <div className="text-center">
      <div className="font-display font-bold text-4xl lg:text-5xl text-primary leading-none mb-2">
        {stat.prefix ?? ""}
        {count}
        {stat.suffix}
      </div>
      <div className="text-sm text-neutral-500 font-medium">{stat.label}</div>
    </div>
  );
}

export function StatsCounter({ stats, className = "" }: StatsCounterProps) {
  const [animate, setAnimate] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAnimate(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 ${className}`}
    >
      {stats.map((stat) => (
        <StatItem key={stat.label} stat={stat} animate={animate} />
      ))}
    </div>
  );
}
