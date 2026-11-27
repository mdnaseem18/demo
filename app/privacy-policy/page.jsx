import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'InfoTak Solutions – Privacy Policy',
  description: 'Privacy policy for InfoTak Solutions',
  alternates: {
    canonical: '/privacy-policy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-grow">
        {/* Page Header */}
        <div className="bg-corp-50 border-b border-[#E3E6EA] py-12 sm:py-16">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-corp-900 tracking-tight">
              InfoTak Solutions – Privacy Policy
            </h1>
            <p className="mt-3 text-base text-corp-600 leading-relaxed">
              Privacy policy for InfoTak Solutions
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-corp-600 hover:text-brand-navy mb-8 transition-colors"
          >
            ← Back to Home
          </a>

          <div className="text-base text-corp-700 leading-[1.7] space-y-8">
            {/* 1. Introduction */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                1. Introduction
              </h2>
              <p>
                InfoTak Solutions (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose and safeguard your personal data in connection with your use of our Site and provision of our Services.
              </p>
            </section>

            {/* 2. Data We Collect */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                2. Data We Collect
              </h2>
              <p className="mb-3">
                2.1 Personal Information You Provide: When you contact us, register for Services, fill forms or otherwise engage with us, we may collect: name, email address, phone number, company name, job title, billing information, project requirements.
              </p>
              <p>
                2.2 Automatically Collected Information: When you visit our Site, we may automatically collect usage data such as your IP address, browser type, device information, pages visited, referral URLs, cookies and similar technologies.
              </p>
            </section>

            {/* 3. How We Use Your Data */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                3. How We Use Your Data
              </h2>
              <p className="mb-3">
                We may use your personal data for the following purposes:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>To provide, maintain and improve our Services and Site.</li>
                <li>To communicate with you (e.g., respond to enquiries, send service-related notices).</li>
                <li>To send marketing communications, if you have opted-in.</li>
                <li>To comply with legal obligations and resolve disputes.</li>
                <li>For internal record-keeping and analytics.</li>
              </ul>
            </section>

            {/* 4. Data Sharing & Disclosure */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                4. Data Sharing &amp; Disclosure
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>We may share your data with service providers (e.g., IT hosting, email services) who assist us in operating the Site and providing Services and who are bound to confidentiality.</li>
                <li>We may disclose your information if required by law or to protect our rights, property or safety and those of others.</li>
                <li>We do not sell your personal data to third parties.</li>
              </ul>
            </section>

            {/* 5. Data Retention */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                5. Data Retention
              </h2>
              <p>
                We will retain your personal data only for as long as required to fulfil the purposes for which we collected it, or as required by applicable law. When data is no longer needed, we will securely delete or anonymize it.
              </p>
            </section>

            {/* 6. Cookies & Tracking Technologies */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                6. Cookies &amp; Tracking Technologies
              </h2>
              <p>
                We use cookies and similar technologies to enhance your user experience, analyse usage patterns and deliver relevant content. You can disable cookies via your browser settings, although doing so may affect some features of the Site.
              </p>
            </section>

            {/* 7. Security */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                7. Security
              </h2>
              <p>
                We take appropriate technical and organisational measures to protect your personal data against unauthorised access, disclosure, alteration or destruction. However, no method of transmission over the internet or method of electronic storage is 100% secure.
              </p>
            </section>

            {/* 8. Your Rights */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                8. Your Rights
              </h2>
              <p className="mb-3">
                Depending on applicable laws, you may have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-3">
                <li>Access the personal data we hold about you.</li>
                <li>Request correction of inaccurate or incomplete data.</li>
                <li>Request deletion of your personal data (subject to legal obligations).</li>
                <li>Object to or restrict processing of your data.</li>
                <li>Withdraw consent at any time if processing is based on your consent.</li>
              </ul>
              <p>
                To exercise any of these rights, please contact us at the details given below.
              </p>
            </section>

            {/* 9. Children's Privacy */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                9. Children&apos;s Privacy
              </h2>
              <p>
                Our Site and Services are not directed to children under the age of 13. We do not knowingly collect personal data from children under 13. If you become aware that a child has provided us with personal data, please contact us and we will take steps to delete such information.
              </p>
            </section>

            {/* 10. Changes to This Policy */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                10. Changes to This Policy
              </h2>
              <p>
                We may update this Privacy Policy from time to time. We will post the updated version on the Site and update the &quot;Last Updated&quot; date. We encourage you to review it periodically.
              </p>
            </section>

            {/* 11. Contact Us */}
            <section>
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                11. Contact Us
              </h2>
              <p className="mb-2">
                For any questions about this Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="space-y-1 font-medium text-corp-800">
                <p>InfoTak Solutions</p>
                <p>
                  Email:{' '}
                  <a
                    href="mailto:infotaksolutions@gmail.com"
                    className="text-brand-navy hover:underline"
                  >
                    infotaksolutions@gmail.com
                  </a>
                </p>
                <p>
                  Phone:{' '}
                  <a
                    href="tel:+919884861447"
                    className="text-brand-navy hover:underline"
                  >
                    +91 9884861447
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
