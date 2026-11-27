'use client';

import { useState } from 'react';
import { siteData } from '../lib/siteData';

export default function Contact() {
  const { contact } = siteData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="bg-corp-50 border-b border-[#E3E6EA] py-16 sm:py-24">
      <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-corp-900 tracking-tight">
            {contact.title}
          </h2>
          <p className="text-base text-corp-600 leading-relaxed">
            {contact.subtitle}
          </p>
        </div>

        {/* Two-Column Grid: Form on Left, Contact Details on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Form Column (Left: 7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E3E6EA] rounded p-6 sm:p-8 shadow-sm">
            <h3 className="text-lg font-bold text-corp-900 mb-6">
              {contact.formTitle}
            </h3>

            {submitted ? (
              <div className="p-6 bg-corp-50 border border-green-200 rounded text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-base font-semibold text-corp-900">
                  Thank you! Your message has been sent.
                </div>
                <p className="text-xs text-corp-600">
                  Our engineering team will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-semibold text-brand-navy hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-corp-800 mb-1.5">
                    {contact.fields.fullName}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded text-corp-900 transition-colors focus:ring-1 focus:ring-brand-navy focus:border-brand-navy ${
                      errors.name ? 'border-red-500 bg-red-50/20' : 'border-[#E3E6EA]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-corp-800 mb-1.5">
                    {contact.fields.emailAddress}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded text-corp-900 transition-colors focus:ring-1 focus:ring-brand-navy focus:border-brand-navy ${
                      errors.email ? 'border-red-500 bg-red-50/20' : 'border-[#E3E6EA]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                {/* Phone Number (Optional) */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-corp-800 mb-1.5">
                    {contact.fields.phoneNumber}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E3E6EA] rounded text-corp-900 transition-colors focus:ring-1 focus:ring-brand-navy focus:border-brand-navy"
                  />
                  <p className="mt-1.5 text-xs text-corp-500 leading-normal">
                    {contact.fields.phoneHelper}
                  </p>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-corp-800 mb-1.5">
                    {contact.fields.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded text-corp-900 transition-colors focus:ring-1 focus:ring-brand-navy focus:border-brand-navy ${
                      errors.message ? 'border-red-500 bg-red-50/20' : 'border-[#E3E6EA]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-brand-navy hover:bg-corp-800 text-white font-medium text-sm px-6 py-3 rounded transition-colors shadow-sm"
                  >
                    {contact.fields.sendButton}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Details Column (Right: 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E3E6EA] rounded p-6 sm:p-8 space-y-6 shadow-sm">
              <h3 className="text-lg font-bold text-corp-900 pb-4 border-b border-[#E3E6EA]">
                {contact.infoTitle}
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider font-semibold text-corp-500">
                    {contact.phoneLabel}
                  </div>
                  <a
                    href={`tel:${siteData.brand.phoneTel}`}
                    className="text-base font-semibold text-corp-900 hover:text-brand-navy transition-colors inline-block"
                  >
                    {contact.phoneValue}
                  </a>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider font-semibold text-corp-500">
                    {contact.emailLabel}
                  </div>
                  <a
                    href={`mailto:${contact.emailValue}`}
                    className="text-base font-semibold text-corp-900 hover:text-brand-navy transition-colors inline-block"
                  >
                    {contact.emailValue}
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider font-semibold text-corp-500">
                    {contact.linkedinLabel}
                  </div>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-corp-900 hover:text-brand-navy transition-colors inline-block"
                  >
                    {contact.linkedinValue}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
