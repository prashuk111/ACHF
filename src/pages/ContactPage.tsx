import { useRef, useState } from 'react';
import { AlertCircle, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Button } from '../components/common/Button';
import { STORE_CONTACT } from '../data/brandContent';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollReveal } from '../hooks/useGsapAnimations';
import { validateEmail, validateRequiredText } from '../utils/validators';

export function ContactPage() {
  useDocumentTitle('Contact & Showroom — Aadhinath Collection');
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef, 'quiet-fade');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [readyToSend, setReadyToSend] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nameCheck = validateRequiredText(name, 'Name', 2);
    if (!nameCheck.valid) {
      setFormError(nameCheck.message ?? 'Please enter your name.');
      setReadyToSend(false);
      return;
    }

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      setFormError(emailCheck.message ?? 'Please enter a valid email.');
      setReadyToSend(false);
      return;
    }

    const msgCheck = validateRequiredText(message, 'Message', 10);
    if (!msgCheck.valid) {
      setFormError(msgCheck.message ?? 'Please share a brief inquiry message.');
      setReadyToSend(false);
      return;
    }

    setFormError(null);
    setReadyToSend(true);
  };

  const composedText = encodeURIComponent(
    `Hello Aadhinath Collection,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nInquiry: ${message.trim()}`
  );
  const whatsappComposeHref = `https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${composedText}`;
  const mailtoComposeHref = `mailto:${STORE_CONTACT.email}?subject=${encodeURIComponent(
    `Showroom Inquiry from ${name.trim()}`
  )}&body=${composedText}`;

  return (
    <div ref={pageRef} className="bg-[#F8F6F1] pb-20">
      <section className="border-b border-[#292722]/10 bg-[#EFE9DF]/45 py-16 sm:py-20">
        <div className="ac-container max-w-4xl">
          <p className="ac-eyebrow mb-3">Concierge &amp; Retail Store</p>
          <h1 className="font-serif text-[2.4rem] leading-tight font-normal text-[#292722] sm:text-[3.3rem]">
            Visit or Contact Our Indore Showroom
          </h1>
          <p className="mt-3 text-[0.96rem] leading-relaxed text-[#524E46] max-w-2xl">
            Reach us directly via WhatsApp, phone, or email, or visit our retail store in Indore for personal guidance across curtains, bedsheets, carpets, towels, blankets, and cushion covers.
          </p>
        </div>
      </section>

      <section className="reveal-section ac-container pt-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Showroom Information Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#D8C8B5] bg-[#FFFFFF] p-7 sm:p-8 space-y-6">
              <h2 className="font-serif text-[1.75rem] font-normal text-[#292722]">
                Showroom Details
              </h2>

              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-[#A58A60] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#756F65]">
                    Address
                  </p>
                  <p className="mt-1 text-[0.92rem] text-[#292722]">{STORE_CONTACT.address}</p>
                  <p className="text-[0.88rem] text-[#524E46]">{STORE_CONTACT.cityRegion}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-[#A58A60] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#756F65]">
                    Store Hours
                  </p>
                  <p className="mt-1 text-[0.92rem] text-[#292722]">{STORE_CONTACT.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-[#A58A60] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#756F65]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={STORE_CONTACT.phoneHref}
                    className="mt-1 inline-block text-[0.92rem] text-[#292722] hover:text-[#A58A60]"
                  >
                    {STORE_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-[#A58A60] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[0.72rem] tracking-[0.18em] uppercase text-[#756F65]">
                    Email
                  </p>
                  <a
                    href={`mailto:${STORE_CONTACT.email}`}
                    className="mt-1 inline-block text-[0.92rem] text-[#292722] hover:text-[#A58A60] break-all"
                  >
                    {STORE_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-[#292722]/10">
                <a
                  href={STORE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[#292722] text-[#F8F6F1] px-6 py-3.5 text-[0.74rem] font-medium tracking-[0.18em] uppercase hover:bg-[#3E3A33] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Direct Inquiry Composer */}
          <div className="lg:col-span-7">
            <div className="border border-[#292722]/12 bg-[#FFFFFF] p-7 sm:p-10">
              <p className="ac-eyebrow mb-2">Direct Inquiry</p>
              <h2 className="font-serif text-[1.9rem] font-normal text-[#292722]">
                Send a Styling or Product Inquiry
              </h2>
              <p className="mt-2 text-[0.88rem] text-[#524E46]">
                Prepare your message below and send it directly to our store via WhatsApp or email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[0.72rem] tracking-[0.18em] uppercase text-[#292722] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setFormError(null);
                      setReadyToSend(false);
                    }}
                    placeholder="Your name"
                    className="w-full border border-[#292722]/20 bg-[#F8F6F1]/60 px-4 py-3 text-[0.9rem] text-[#292722] focus:border-[#A58A60] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[0.72rem] tracking-[0.18em] uppercase text-[#292722] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setFormError(null);
                      setReadyToSend(false);
                    }}
                    placeholder="name@example.com"
                    className="w-full border border-[#292722]/20 bg-[#F8F6F1]/60 px-4 py-3 text-[0.9rem] text-[#292722] focus:border-[#A58A60] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[0.72rem] tracking-[0.18em] uppercase text-[#292722] mb-2"
                  >
                    Inquiry Notes
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setFormError(null);
                      setReadyToSend(false);
                    }}
                    placeholder="Share room dimensions, curtain lengths, or textile preferences..."
                    className="w-full border border-[#292722]/20 bg-[#F8F6F1]/60 px-4 py-3 text-[0.9rem] text-[#292722] focus:border-[#A58A60] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="inline-flex items-center gap-2 text-[0.84rem] text-[#8B3A2B]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {formError}
                  </p>
                )}

                {readyToSend ? (
                  <div
                    role="status"
                    className="border border-[#D8C8B5] bg-[#F8F6F1] p-5 space-y-4"
                  >
                    <p className="text-[0.86rem] text-[#292722]">
                      Your inquiry is ready. Choose how you would like to send it directly to Aadhinath Collection:
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={whatsappComposeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#292722] text-[#F8F6F1] px-5 py-2.5 text-[0.72rem] tracking-[0.18em] uppercase hover:bg-[#3E3A33]"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                        Send via WhatsApp
                      </a>
                      <a
                        href={mailtoComposeHref}
                        className="inline-flex items-center gap-2 border border-[#292722]/35 text-[#292722] px-5 py-2.5 text-[0.72rem] tracking-[0.18em] uppercase hover:bg-[#EFE9DF]"
                      >
                        <Mail className="h-4 w-4" strokeWidth={1.6} />
                        Send via Email
                      </a>
                    </div>
                  </div>
                ) : (
                  <Button type="submit" variant="primary" size="md">
                    Prepare Inquiry
                  </Button>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
