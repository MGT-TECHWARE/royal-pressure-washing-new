import { useState } from 'react';
import type { FormEvent } from 'react';
import { Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { FadeIn } from './FadeIn';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get('name'),
      phone: fd.get('phone'),
      email: fd.get('email'),
      service: fd.get('service'),
      message: fd.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('request failed');
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again or call us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-4 bg-[#f5f6f8] border-2 border-[#eaedf0] rounded-xl text-[#1a1a1a] font-sans text-base placeholder-gray-400 transition-all focus:outline-none focus:border-[color:var(--color-accent)] focus:bg-white focus:ring-4 focus:ring-[color:var(--color-accent)]/10';

  return (
    <section id="contact" className="py-24 md:py-32 bg-[color:var(--color-navy)] text-white">
      <div className="max-w-[1200px] w-[90%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-start">

        <FadeIn>
          <div>
            <span className="eyebrow mb-5">Get Started</span>
            <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] text-white mt-3 mb-5 leading-[1.05]">
              Ready For A<br />Fresh Start?
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10 max-w-[45ch]">
              Stop letting grime dictate your curb appeal. Reach out today for a no-nonsense, transparent estimate —
              and treat your property like royalty.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="tel:+12058341801"
                className="group flex items-start gap-4 p-4 md:p-5 bg-white/[0.05] border border-white/10 rounded-xl hover:bg-white/[0.1] hover:border-white/20 transition-all"
              >
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[color:var(--color-accent)]/15 flex items-center justify-center text-[color:var(--color-accent-bright)]">
                  <Phone size={22} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-white/50 mb-1">Call Us Directly</p>
                  <p className="font-heading text-lg font-medium text-white group-hover:text-[color:var(--color-accent-bright)] transition-colors">
                    (205) 834-1801
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 md:p-5 bg-white/[0.05] border border-white/10 rounded-xl">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-[color:var(--color-accent)]/15 flex items-center justify-center text-[color:var(--color-accent-bright)]">
                  <MapPin size={22} strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-white/50 mb-1">Service Area</p>
                  <p className="font-heading text-lg font-medium text-white">
                    Orlando &amp; Central Florida
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative bg-white text-[#1a1a1a] rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            <div
              className="absolute top-0 left-0 right-0 h-[5px]"
              style={{ background: 'linear-gradient(90deg, var(--color-accent), var(--color-accent-bright))' }}
            />
            <div className="p-7 md:p-10">
              {submitted ? (
                <div className="min-h-[400px] flex flex-col items-center justify-center text-center">
                  <div className="w-14 h-14 rounded-full bg-[color:var(--color-accent)]/15 flex items-center justify-center mb-6">
                    <CheckCircle size={30} className="text-[color:var(--color-accent)]" />
                  </div>
                  <h3 className="font-heading text-2xl text-[color:var(--color-navy)] mb-3">Request Sent!</h3>
                  <p className="text-[color:var(--color-text-secondary)] max-w-sm leading-relaxed">
                    Thank you for reaching out. We'll be in touch within 24 hours with your custom Royal quote.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-heading text-2xl text-[color:var(--color-navy)] mb-1">Get Your Free Quote</h3>
                    <p className="text-[color:var(--color-text-tertiary)] text-sm">
                      Fill out the form and we'll get back to you within 24 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input name="name"  required placeholder="Your Name"     className={inputClass} />
                    <input name="phone" type="tel"   required placeholder="Phone Number"  className={inputClass} />
                  </div>

                  <input name="email" type="email" required placeholder="Email Address" className={inputClass} />

                  <select name="service" required defaultValue="" className={`${inputClass} appearance-none pr-11 bg-no-repeat`}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%239ca3af' stroke-width='2' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                      backgroundPosition: 'right 18px center',
                      backgroundSize: '14px',
                    }}
                  >
                    <option value="" disabled>Select a Service</option>
                    <option value="roof">Roof Cleaning</option>
                    <option value="driveway">Driveway &amp; Concrete</option>
                    <option value="patio">Patio &amp; Deck</option>
                    <option value="sidewalk">Sidewalks &amp; Walkways</option>
                    <option value="house-wash">House Soft Washing</option>
                    <option value="fence">Fence Cleaning</option>
                    <option value="commercial">Commercial Exterior</option>
                    <option value="other">Other / Multiple</option>
                  </select>

                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your property and what you need..."
                    className={`${inputClass} resize-y min-h-[120px]`}
                  />

                  {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full flex items-center justify-center gap-2 py-[18px] rounded-xl bg-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-hover)] text-white font-heading uppercase tracking-wider text-lg font-semibold shadow-[0_4px_15px_rgba(124,58,237,0.35)] hover:shadow-[0_8px_25px_rgba(124,58,237,0.45)] hover:-translate-y-0.5 transition-all disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Send My Request'}
                    {!submitting && <Send size={16} className="transition-transform group-hover:translate-x-0.5" />}
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
