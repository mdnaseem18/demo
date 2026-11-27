import Image from 'next/image';
import { siteData } from '../lib/siteData';

export default function Hero() {
  const { hero, brand } = siteData;

  return (
    <section id="home" className="bg-white border-b border-[#E3E6EA] py-16 sm:py-20 lg:py-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Outlined Tags */}
            <div className="flex flex-wrap gap-2">
              {hero.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block text-xs font-medium text-corp-700 bg-corp-50 border border-[#E3E6EA] px-3 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Headline (One H1) */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-corp-900 tracking-tight leading-tight">
              {hero.headline}
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-corp-600 leading-relaxed max-w-2xl">
              {hero.subheadline}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-brand-navy hover:bg-corp-800 text-white font-medium text-sm sm:text-base px-6 py-3 rounded transition-colors shadow-sm"
              >
                {hero.buttons.getStarted}
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center bg-white hover:bg-corp-50 text-corp-800 font-medium text-sm sm:text-base px-6 py-3 border border-[#E3E6EA] rounded transition-colors"
              >
                {hero.buttons.exploreServices}
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center bg-transparent hover:bg-corp-50 text-corp-700 font-medium text-sm sm:text-base px-5 py-3 border border-transparent hover:border-[#E3E6EA] rounded transition-colors"
              >
                {hero.buttons.discoverMore}
              </a>
            </div>
          </div>

          {/* Right Logo Presentation */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-xs bg-corp-50 border border-[#E3E6EA] rounded p-8 flex flex-col items-center justify-center text-center">
              <div className="w-32 h-32 relative mb-4">
                <Image
                  src={brand.logoSrc}
                  alt={brand.name}
                  width={128}
                  height={128}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <span className="font-semibold text-lg text-corp-900 tracking-tight">
                {brand.name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
