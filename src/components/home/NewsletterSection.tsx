import { useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Info } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useGsapAnimations';
import { validateEmail } from '../../utils/validators';

export function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [validatedPreviewEmail, setValidatedPreviewEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setError(check.message ?? 'Please enter a valid email address.');
      setValidatedPreviewEmail(null);
      return;
    }

    setError(null);
    setValidatedPreviewEmail(email.trim());
  };

  return (
    <section
      ref={sectionRef}
      className="ac-section bg-[#EFE9DF]/55 border-t border-[#292722]/10"
      aria-label="Private Dispatch Newsletter"
    >
      <div className="ac-container">
        <div className="reveal-section grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-3">
            <p className="ac-eyebrow">Private Dispatch</p>
            <h2 className="font-serif text-[2rem] leading-[1.12] font-normal text-[#292722] sm:text-[2.45rem]">
              Seasonal Editions &amp; Showroom Notes
            </h2>
            <p className="text-[0.92rem] leading-relaxed text-[#524E46] max-w-md">
              Occasional dispatches when new curtain weaves, bedding capsules, and textile studies arrive.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col sm:flex-row items-stretch border-b border-[#292722]/35 pb-2 gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                  if (validatedPreviewEmail) setValidatedPreviewEmail(null);
                }}
                placeholder="Your email address"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className="flex-1 bg-transparent py-2 text-[0.94rem] text-[#292722] placeholder:text-[#756F65] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 py-2 px-4 text-[0.74rem] font-medium tracking-[0.2em] uppercase text-[#292722] hover:text-[#A58A60] cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </form>

            {error && (
              <p
                id="newsletter-error"
                role="alert"
                className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] text-[#8B3A2B]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </p>
            )}

            {validatedPreviewEmail && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 border border-[#D8C8B5] bg-[#F8F6F1] p-3.5 text-[0.82rem] text-[#292722]"
              >
                <Info className="h-4 w-4 text-[#A58A60] shrink-0 mt-0.5" />
                <p>
                  <strong>Email validated ({validatedPreviewEmail}):</strong> Live subscription persistence is not yet connected in this frontend-only phase. Your email was not stored or transmitted.
                </p>
              </div>
            )}

            <p className="mt-3 text-[0.74rem] text-[#756F65]">
              Frontend validation preview — backend integration scheduled for Phase 2.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
