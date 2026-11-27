import { siteData } from '../lib/siteData';

export default function Process() {
  const { process } = siteData;

  return (
    <section className="bg-white border-b border-[#E3E6EA] py-16 sm:py-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-corp-900 tracking-tight">
            {process.title}
          </h2>
          <p className="text-base text-corp-600 leading-relaxed">
            {process.subtitle}
          </p>
        </div>

        {/* 3-Step Horizontal Stepper with thin connecting lines */}
        <div className="relative">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-10 left-12 right-12 h-0.5 bg-[#E3E6EA] -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {process.steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E3E6EA] md:border-transparent md:bg-transparent rounded p-6 md:p-0 space-y-4"
              >
                {/* Step Circle with Numeral */}
                <div className="w-16 h-16 rounded-full bg-corp-50 border-2 border-brand-navy flex items-center justify-center font-bold text-lg text-brand-navy shadow-sm">
                  {step.step}
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-corp-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-corp-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Links (Terms & Conditions, Privacy Policy) */}
        <div className="pt-8 border-t border-[#E3E6EA] flex items-center gap-6 text-xs text-corp-500">
          {process.legalLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="hover:text-corp-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
