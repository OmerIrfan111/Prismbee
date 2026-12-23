import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from './SEO';
import { PLANS } from '../data/pricing';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  // Prefill from homepage links: ?plan=growth or ?audit=1&brand=...
  const [searchParams] = useSearchParams();
  const plan = PLANS.find((p) => p.id === searchParams.get('plan'));
  let defaultMessage = '';
  if (plan) defaultMessage = `I'd like to start with the ${plan.name} package. `;
  else if (searchParams.has('audit')) defaultMessage = "I'd like the free mini audit. My Instagram handle is ";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      brand: formData.get('brand'),
      service: formData.get('service'),
      message: formData.get('message')
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`Contact API returned ${response.status}`);
      }
      setIsSubmitted(true);
    } catch (err) {
      console.error('Contact form failed:', err);
      setError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="w-full min-h-screen pt-36 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-white">
      <SEO
        title="Contact Prismbee | Book a Digital Growth Strategy Call"
        description="Ready to turn attention into revenue? Contact Prismbee today to discuss your video production, social media content, and web design goals. Book a free call."
        canonical="https://www.prismbee.site/contact"
      />

      {/* Header */}
      <div className="mb-16 md:mb-24">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#10B981] mb-3 block">
          Get in Touch
        </span>
        <h1 className="text-[#064E3B] font-extrabold text-[clamp(3.5rem,10vw,8.5rem)] tracking-[-0.04em] leading-[0.85] select-none">
          Contact.
        </h1>
        <p className="mt-6 text-[#064E3B] font-semibold text-[clamp(1.15rem,2.2vw,1.6rem)] leading-snug tracking-tight max-w-[580px]">
          Ready to talk? Tell us where your brand is today and where you want it to go.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column info */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#064E3B] tracking-tight mb-2">
              New Business.
            </h2>
            <a
              href="mailto:contact@prismbee.site"
              className="text-xl sm:text-2xl font-semibold text-[#10B981] hover:underline tracking-tight"
            >
              contact@prismbee.site
            </a>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#064E3B] tracking-tight mb-2">
              Offices.
            </h2>
            <p className="text-lg font-medium text-[#1e293b]/80 tracking-tight leading-relaxed">
              New York · London · Remote Worldwide
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#064E3B] tracking-tight mb-2">
              Social.
            </h2>
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/prismbee.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-[#10B981] hover:underline tracking-tight inline-flex items-center gap-1"
              >
                Instagram ↗
              </a>
              <a
                href="https://www.linkedin.com/company/prismbee/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-[#10B981] hover:underline tracking-tight inline-flex items-center gap-1"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="p-8 rounded-[24px] bg-[#F0FDF4] border border-[#A7F3D0]/60">
            <h3 className="text-xl font-bold text-[#064E3B] tracking-tight mb-2">
              Expected Response Time.
            </h3>
            <p className="text-base font-medium text-[#1e293b]/80 tracking-tight">
              Our partners review inbound inquiries within 24 business hours.
            </p>
          </div>
        </div>

        {/* Right Column: Clean, Minimal Form */}
        <div className="lg:col-span-7">
          {isSubmitted ? (
            <div className="p-12 sm:p-16 rounded-[32px] bg-[#F0FDF4] border border-[#A7F3D0] flex flex-col items-start gap-4">
              <span className="text-[#10B981] font-bold text-xl">Thank you.</span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#064E3B] tracking-tight">
                Message received.
              </h3>
              <p className="text-lg font-medium text-[#1e293b]/80 tracking-tight">
                We'll review your project details and reach out within 24 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="pill-cta mt-6 text-sm"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 p-8 sm:p-12 rounded-[32px] bg-[#F0FDF4] border border-[#A7F3D0]/60"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-[#064E3B] mb-2 tracking-tight">
                    Name.
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    name="name"
                    disabled={isLoading}
                    placeholder="Jane Doe"
                    className="w-full bg-white border border-[#064E3B]/15 rounded-xl px-4 py-3.5 text-[#064E3B] font-medium placeholder:text-[#064E3B]/40 focus:border-[#10B981] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-[#064E3B] mb-2 tracking-tight">
                    Email.
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    name="email"
                    disabled={isLoading}
                    placeholder="jane@brand.com"
                    className="w-full bg-white border border-[#064E3B]/15 rounded-xl px-4 py-3.5 text-[#064E3B] font-medium placeholder:text-[#064E3B]/40 focus:border-[#10B981] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="brand" className="block text-sm font-bold text-[#064E3B] mb-2 tracking-tight">
                    Brand / Company.
                  </label>
                  <input
                    id="brand"
                    required
                    type="text"
                    name="brand"
                    defaultValue={searchParams.get('brand') || ''}
                    disabled={isLoading}
                    placeholder="Acme Co."
                    className="w-full bg-white border border-[#064E3B]/15 rounded-xl px-4 py-3.5 text-[#064E3B] font-medium placeholder:text-[#064E3B]/40 focus:border-[#10B981] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-[#064E3B] mb-2 tracking-tight">
                    Service Interest.
                  </label>
                  <select
                    id="service"
                    required
                    name="service"
                    defaultValue=""
                    disabled={isLoading}
                    className="w-full bg-white border border-[#064E3B]/15 rounded-xl px-4 py-3.5 text-[#064E3B] font-medium focus:border-[#10B981] focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="" disabled>Select service</option>
                    <option value="social">Organic Social Growth</option>
                    <option value="web">Web Engineering & Design</option>
                    <option value="brand">Brand Identity Systems</option>
                    <option value="full">Full Growth Engine</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-[#064E3B] mb-2 tracking-tight">
                  Message.
                </label>
                <textarea
                  id="message"
                  required
                  name="message"
                  defaultValue={defaultMessage}
                  rows={4}
                  disabled={isLoading}
                  placeholder="Tell us about your brand and growth goals..."
                  className="w-full bg-white border border-[#064E3B]/15 rounded-xl px-4 py-3.5 text-[#064E3B] font-medium placeholder:text-[#064E3B]/40 focus:border-[#10B981] focus:outline-none transition-colors resize-none"
                />
              </div>

              {error && (
                <div role="alert" className="text-red-700 bg-red-50 p-4 rounded-xl text-sm font-semibold">
                  Your message was not sent. Please try again, or email us at{' '}
                  <a href="mailto:contact@prismbee.site" className="underline">contact@prismbee.site</a>.
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="pill-cta w-full py-4 text-base"
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
