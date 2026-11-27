import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'InfoTak Solutions – Terms & Conditions',
  description: 'Terms and conditions for using InfoTak Solutions services',
  alternates: {
    canonical: '/terms-and-conditions',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <main className="flex-grow">
        {/* Page Header */}
        <div className="bg-corp-50 border-b border-[#E3E6EA] py-12 sm:py-16">
          <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-corp-900 tracking-tight">
              InfoTak Solutions – Terms &amp; Conditions
            </h1>
            <p className="mt-3 text-base text-corp-600 leading-relaxed">
              Terms and conditions for using InfoTak Solutions services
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
            {/* 1. Company Information */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                1. Company Information
              </h2>
              <p>
                InfoTak Solutions is a software product development and services firm registered under: Udyam Registration – Micro, Small &amp; Medium Enterprises (MSME), Government of India. This ensures compliance with MSME regulations, business transparency, and operational legitimacy.
              </p>
            </section>

            {/* 2. Acceptance of Terms */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                2. Acceptance of Terms
              </h2>
              <p>
                By accessing this site, submitting enquiries, requesting services, or engaging in any interaction with InfoTak Solutions, you agree to these Terms &amp; Conditions and our Privacy Policy. Any breach may result in termination of access and/or legal action.
              </p>
            </section>

            {/* 3. Scope of Services */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                3. Scope of Services
              </h2>
              <p className="mb-3">
                InfoTak Solutions provides (but is not limited to):
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-3">
                <li>Custom software product development</li>
                <li>Full-stack application development</li>
                <li>Website development &amp; maintenance</li>
                <li>Software consulting and enhancement</li>
                <li>Automation, API integrations &amp; process optimization</li>
                <li>IT support &amp; software-based services</li>
              </ul>
              <p>
                All service engagements are governed by written agreements, quotes, proposals, or SOW (Statement of Work) issued by InfoTak Solutions.
              </p>
            </section>

            {/* 4. Eligibility */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                4. Eligibility
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>You must be at least 18 years old, for collaborations, agreements</li>
                <li>Legally authorized by your organization or business to communicate and enter into agreements that is provided by us.</li>
              </ul>
            </section>

            {/* 5. User Commitments */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                5. User Commitments
              </h2>
              <p className="mb-3">
                You agree that you will NOT:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-3">
                <li>Misuse or modify website content</li>
                <li>Attempt unauthorized access to systems, servers, or accounts</li>
                <li>Copy, reproduce, or distribute website material without consent</li>
                <li>Upload malware, bots, harmful code, or attempt cyber-attacks</li>
                <li>Use the site for fraudulent, abusive, or illegal activity</li>
              </ul>
              <p>
                Any such activity will result in immediate access termination and may be subject to legal action under IT Act (India).
              </p>
            </section>

            {/* 6. Intellectual Property Rights */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                6. Intellectual Property Rights
              </h2>
              <p className="mb-3">
                All content on this website — including software, code, trademarks, text, graphics, logos, UI/UX, videos, and design — is the exclusive property of InfoTak Solutions.
              </p>
              <p className="mb-3">
                You may NOT:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-3">
                <li>Copy or reuse our content</li>
                <li>Sell, license, or distribute any material</li>
                <li>Reverse engineer our software, tools, or digital assets</li>
              </ul>
              <p>
                Permission must be obtained in writing before using any of our intellectual property.
              </p>
            </section>

            {/* 7. Payments, Fees & Commercial Terms */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                7. Payments, Fees &amp; Commercial Terms
              </h2>
              <p className="mb-3">
                For paid services:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Payment terms will be specified in the quotation or SOW.</li>
                <li>Project execution begins only after advance payment (where applicable).</li>
                <li>Non-payment may lead to suspension of services and/or withholding of deliverables.</li>
                <li>All payments are non-refundable unless specifically mentioned in the service agreement.</li>
                <li>As an Udyam-registered MSME, InfoTak Solutions is entitled to protections under the MSME Act regarding delayed payments.</li>
              </ul>
            </section>

            {/* 8. Service Delivery & Limitations */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                8. Service Delivery &amp; Limitations
              </h2>
              <p className="mb-3">
                While we strive to deliver the highest quality:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>We do not guarantee operation without interruptions or errors.</li>
                <li>Information on the website may include typographical or technical errors.</li>
                <li>Third-party tools, APIs, or dependencies may affect service availability.</li>
                <li>We are not liable for delays caused by external services or client-related delays (content, approvals, responses).</li>
              </ul>
            </section>

            {/* 9. Liability Limitation */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                9. Liability Limitation
              </h2>
              <p className="mb-3">
                To the fullest extent permitted by law:
              </p>
              <p className="mb-3">
                InfoTak Solutions is not liable for:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-3">
                <li>Loss of data</li>
                <li>Loss of profits or business interruption</li>
                <li>Technical issues beyond our control</li>
                <li>Damages resulting from unauthorized access</li>
              </ul>
              <p>
                Our maximum total liability, if applicable, will not exceed the amount paid by the client for the specific service.
              </p>
            </section>

            {/* 10. Third-Party Links */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                10. Third-Party Links
              </h2>
              <p>
                Our site may contain links to external websites. We do not control or endorse their content, policies, or security. Users should review third-party terms before interacting with them.
              </p>
            </section>

            {/* 11. Termination */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                11. Termination
              </h2>
              <p className="mb-3">
                InfoTak Solutions reserves the right to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 mb-3">
                <li>Terminate or suspend website access</li>
                <li>Reject service requests</li>
                <li>Block users engaged in misuse or policy violations</li>
              </ul>
              <p>
                Termination does not affect any obligation for payments or completed deliverables.
              </p>
            </section>

            {/* 12. Governing Law & Jurisdiction */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                12. Governing Law &amp; Jurisdiction
              </h2>
              <p>
                These Terms are governed by the laws of: Government of India, State of Tamil Nadu. Any disputes will be handled exclusively in the courts of Chennai, Tamil Nadu.
              </p>
            </section>

            {/* 13. Changes to Terms */}
            <section className="border-b border-[#E3E6EA] pb-8">
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                13. Changes to Terms
              </h2>
              <p>
                We may update or revise these Terms at any time without prior notice. Updated versions will be posted on this page, and continued use of the website indicates your acceptance.
              </p>
            </section>

            {/* 14. Contact Information */}
            <section>
              <h2 className="text-lg sm:text-xl font-bold text-corp-900 mb-3">
                14. Contact Information
              </h2>
              <p className="mb-2">
                For questions about these Terms, contact:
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
