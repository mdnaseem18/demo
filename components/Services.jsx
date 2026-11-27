'use client';

import { useState } from 'react';
import { siteData } from '../lib/siteData';

export default function Services() {
  const { services } = siteData;
  const [expandedCards, setExpandedCards] = useState({});

  const toggleExpand = (idx) => {
    setExpandedCards((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section id="services" className="bg-corp-50 border-b border-[#E3E6EA] py-16 sm:py-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs uppercase tracking-wider font-semibold text-corp-500">
            {services.preTitle}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-corp-900 tracking-tight">
            {services.title}
          </h2>
          <p className="text-base text-corp-600 leading-relaxed">
            {services.subtitle}
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {services.items.map((item, idx) => {
            const isExpanded = !!expandedCards[idx];

            return (
              <div
                key={idx}
                className="bg-white border border-[#E3E6EA] rounded p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:shadow-sm hover:border-corp-300"
              >
                <div className="space-y-5">
                  {/* Service Title */}
                  <h3 className="text-lg font-bold text-corp-900 tracking-tight">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-corp-600 leading-relaxed">
                    {item.description}
                  </p>

                  {/* 4 Feature Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-corp-700 bg-corp-50 border border-[#E3E6EA] px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Our Approach */}
                  <div className="pt-2 border-t border-[#E3E6EA] space-y-1.5">
                    <div className="text-xs font-semibold text-corp-900 uppercase tracking-wider">
                      {item.approach.label}
                    </div>
                    <p className="text-xs text-corp-600 leading-relaxed">
                      {item.approach.text}
                    </p>
                  </div>

                  {/* Detailed Options & What We Provide (Rendered in DOM, toggled visually) */}
                  <div className={`pt-4 border-t border-[#E3E6EA] space-y-5 ${isExpanded ? 'block' : 'hidden'}`}>
                    {/* Available Options */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-corp-900 uppercase tracking-wider">
                        {item.options.label}
                      </div>
                      <ul className="grid grid-cols-1 gap-1 text-xs text-corp-700">
                        {item.options.items.map((opt, oIdx) => (
                          <li key={oIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-navy flex-shrink-0" />
                            <span>{opt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* What We Provide */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-corp-900 uppercase tracking-wider">
                        {item.provide.label}
                      </div>
                      <ul className="grid grid-cols-1 gap-1 text-xs text-corp-700">
                        {item.provide.items.map((prv, pIdx) => (
                          <li key={pIdx} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-navy flex-shrink-0" />
                            <span>{prv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Flexibility */}
                    <div className="space-y-1.5 pt-1 border-t border-[#E3E6EA]">
                      <div className="text-xs font-semibold text-corp-900 uppercase tracking-wider">
                        {item.flexibility.label}
                      </div>
                      <p className="text-xs text-corp-600 leading-relaxed">
                        {item.flexibility.text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Expand / Collapse Button */}
                <div className="pt-6 mt-4 border-t border-[#E3E6EA]">
                  <button
                    type="button"
                    onClick={() => toggleExpand(idx)}
                    className="w-full inline-flex items-center justify-between text-xs font-semibold text-corp-800 hover:text-brand-navy py-2 px-3 bg-corp-50 hover:bg-corp-100 border border-[#E3E6EA] rounded transition-colors"
                    aria-expanded={isExpanded}
                  >
                    <span>{item.button}</span>
                    <svg
                      className={`w-4 h-4 text-corp-500 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing CTA Banner */}
        <div className="bg-white border border-[#E3E6EA] rounded p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-bold text-corp-900 tracking-tight">
              {services.ctaBanner.headline}
            </h3>
          </div>
          <div className="flex-shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-brand-navy hover:bg-corp-800 text-white font-medium text-sm sm:text-base px-6 py-3 rounded transition-colors shadow-sm"
            >
              {services.ctaBanner.button}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
