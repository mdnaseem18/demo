import Image from 'next/image';
import { siteData } from '../lib/siteData';

export default function Founder() {
  const { founder } = siteData.about;

  return (
    <section className="bg-white border-b border-[#E3E6EA] py-16 sm:py-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-corp-900 tracking-tight">
            {founder.sectionTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Photo Column: neutral corporate crop */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md border border-[#E3E6EA] rounded p-2 bg-corp-50 shadow-sm">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded bg-corp-100">
                <Image
                  src={founder.photoSrc}
                  alt={`${founder.name} - ${founder.role}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="p-4 text-center">
                <div className="text-lg font-bold text-corp-900">{founder.name}</div>
                <div className="text-sm font-medium text-corp-600">{founder.role}</div>
              </div>
            </div>
          </div>

          {/* Bio & Credentials Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-[#E3E6EA] pb-4">
              <h3 className="text-xl sm:text-2xl font-bold text-corp-900">
                {founder.name}
              </h3>
              <p className="text-sm font-medium text-corp-600 mt-1">
                {founder.role}
              </p>
            </div>

            <div className="space-y-4 text-base text-corp-600 leading-relaxed">
              {founder.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Highlights Grid */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#E3E6EA]">
              {founder.highlights.map((h, idx) => (
                <div key={idx} className="p-4 bg-corp-50 border border-[#E3E6EA] rounded">
                  <div className="text-sm font-semibold text-corp-900">
                    {h.title}
                  </div>
                  <div className="mt-1 text-xs text-corp-600 leading-normal">
                    {h.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
