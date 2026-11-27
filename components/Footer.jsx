import Image from 'next/image';
import { siteData } from '../lib/siteData';

export default function Footer() {
  const { footer, brand } = siteData;

  return (
    <footer className="bg-corp-900 text-corp-300 border-t border-corp-800">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Column 1: Brand & Contact (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 relative flex-shrink-0 bg-white rounded p-1">
                <Image
                  src={brand.logoSrc}
                  alt={brand.name}
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-semibold text-lg text-white tracking-tight">
                {footer.brandName}
              </span>
            </div>

            <p className="text-xs text-corp-400 leading-relaxed max-w-sm">
              {footer.blurb}
            </p>

            <div className="pt-2 space-y-1 text-xs">
              <div>
                <a
                  href={`mailto:${footer.email}`}
                  className="text-corp-300 hover:text-white transition-colors"
                >
                  {footer.email}
                </a>
              </div>
              <div>
                <a
                  href={`tel:${siteData.brand.phoneTel}`}
                  className="text-corp-300 hover:text-white transition-colors"
                >
                  {footer.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              {footer.quickLinksTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-corp-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              {footer.ourServicesTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {footer.servicesList.map((service) => (
                <li key={service} className="text-corp-400">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-corp-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-corp-500">
          <div>{footer.copyright}</div>
        </div>
      </div>
    </footer>
  );
}
