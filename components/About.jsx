'use client';

import { useState, useEffect, useRef } from 'react';
import { siteData } from '../lib/siteData';

export default function About() {
  const { about } = siteData;
  const statsRef = useRef(null);
  const [counts, setCounts] = useState([0, 0, 0]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setCounts(about.stats.map((s) => s.target));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          observer.disconnect();

          const duration = 1800; // 1.8 seconds (within 1.5-2s range)
          const startTime = performance.now();
          const targets = about.stats.map((s) => s.target);

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic: decelerating to zero velocity
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            const nextCounts = targets.map((target) =>
              Math.floor(target * easeProgress)
            );
            setCounts(nextCounts);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCounts(targets);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [about.stats]);

  return (
    <section id="about" className="bg-corp-50 border-b border-[#E3E6EA] py-16 sm:py-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Heading & Two-Column Text */}
        <div className="space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-corp-900 tracking-tight">
            {about.title}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-base text-corp-600 leading-relaxed">
            <div className="space-y-4">
              <p>{about.paragraphs[0]}</p>
              <p>{about.paragraphs[1]}</p>
            </div>
            <div className="space-y-4">
              <p>{about.paragraphs[2]}</p>
            </div>
          </div>
        </div>

        {/* Stats Row: plain row separated by thin dividers, animated count-up */}
        <div ref={statsRef} className="border-y border-[#E3E6EA] py-8 bg-white rounded">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E3E6EA]">
            {about.stats.map((stat, idx) => (
              <div key={idx} className="px-6 py-4 sm:py-0 text-center">
                <div className="text-3xl sm:text-4xl font-bold text-corp-900 tracking-tight">
                  {counts[idx]}+
                </div>
                <div className="mt-1 text-sm font-medium text-corp-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us (First Instance): 4-column grid with thin top border, no card shadows */}
        <div className="space-y-8">
          <h3 className="text-xl sm:text-2xl font-bold text-corp-900 tracking-tight">
            {about.whyChooseUs.title}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {about.whyChooseUs.items.map((item, idx) => (
              <div
                key={idx}
                className="pt-4 border-t-2 border-brand-navy space-y-2"
              >
                <h4 className="text-base font-semibold text-corp-900">
                  {item.title}
                </h4>
                <p className="text-sm text-corp-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
