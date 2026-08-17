import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import { SectionLabel } from '@/components/SectionElements';
import { branches } from '@/data/branches';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <SEO
        title="Contact FlexFit Gym | Lahore"
        description="Contact FlexFit Gym — Valencia Town and Lake City, Lahore. Call +92 336 4404573 or send us a message."
        canonical="/contact"
      />

      <section className="pt-32 pb-16 md:pb-20 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="CONTACT" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82] mb-16">
              COME<br />
              TRAIN<br />
              <span className="text-red">WITH US.</span>
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-surface">
        <div className="container-fluid py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-px bg-ink-border">
            {branches.map((branch) => (
              <Reveal key={branch.id}>
                <div className="bg-ink-card p-8 md:p-12">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="font-display text-5xl text-ink-border">{branch.number}</span>
                    <h2 className="font-display text-3xl md:text-4xl text-bone">
                      {branch.area.toUpperCase()}
                    </h2>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-red mt-0.5 shrink-0" />
                      <div>
                        {branch.addressLines.map((line, i) => (
                          <p key={i} className="text-sm text-bone/70">{line}</p>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={18} className="text-red shrink-0" />
                      <a href={`tel:${branch.phoneRaw}`} className="text-sm text-bone/70 hover:text-red transition-colors">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={18} className="text-red shrink-0" />
                      <p className="text-sm text-bone/70">{branch.hours}</p>
                    </div>
                  </div>

                  <MagneticButton
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.mapsQuery)}`}
                    variant="outline"
                  >
                    GET DIRECTIONS
                  </MagneticButton>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-bg py-20 md:py-32">
        <div className="container-fluid max-w-2xl">
          <Reveal>
            <SectionLabel label="SEND A MESSAGE" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-huge text-bone leading-[0.9] mb-12">
              GET IN<br />
              <span className="text-red">TOUCH.</span>
            </h2>
          </Reveal>

          {sent ? (
            <Reveal delay={200}>
              <div className="border border-red p-12 text-center">
                <h3 className="font-display text-4xl text-bone mb-4">MESSAGE SENT.</h3>
                <p className="text-bone/60">We'll get back to you shortly.</p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({ name: '', phone: '', email: '', message: '' });
                  }}
                  className="mt-6 text-sm text-red hover:text-red-bright transition-colors"
                >
                  Send another message
                </button>
              </div>
            </Reveal>
          ) : (
            <Reveal delay={200}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <Field
                  label="Full Name"
                  id="name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />
                <div className="grid md:grid-cols-2 gap-6">
                  <Field
                    label="Phone"
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    required
                  />
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block label-text text-ash mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full bg-transparent border border-ink-border px-4 py-3 text-bone focus:border-red outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-red text-bone text-sm font-semibold tracking-wide hover:bg-red-bright transition-colors duration-300"
                >
                  SEND MESSAGE
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                </button>
              </form>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block label-text text-ash mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-transparent border border-ink-border px-4 py-3 text-bone focus:border-red outline-none transition-colors"
      />
    </div>
  );
}
