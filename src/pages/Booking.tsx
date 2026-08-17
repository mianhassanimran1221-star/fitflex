import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import SEO from '@/components/SEO';
import Reveal from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionElements';
import { branches, getBranch } from '@/data/branches';

export default function Booking() {
  const location = useLocation();
  const preselectedBranch = location.state?.branchId as string | undefined;

  const [selectedBranch, setSelectedBranch] = useState<string | null>(
    preselectedBranch ?? null
  );
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    interest: 'Gym Visit',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedBranchData = selectedBranch ? getBranch(selectedBranch) : null;

  return (
    <>
      <SEO
        title="Book a Visit — FlexFit Gym | Lahore"
        description="Book a visit to FlexFit Gym in Valencia Town or Lake City, Lahore. Choose your location and request a visit."
        canonical="/book"
      />

      <section className="pt-32 pb-16 md:pb-20 bg-ink-bg">
        <div className="container-fluid">
          <Reveal>
            <SectionLabel label="BOOKING" className="mb-8" />
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-mega text-bone leading-[0.82] mb-6">
              START<br />
              <span className="text-red">HERE.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg text-bone/60 max-w-md">
              Book a visit to experience FlexFit in person.
            </p>
          </Reveal>
        </div>
      </section>

      {submitted ? (
        <section className="py-20 md:py-32 bg-ink-bg">
          <div className="container-fluid max-w-xl">
            <Reveal>
              <div className="border border-red p-12 md:p-16 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 border-2 border-red rounded-full mb-8">
                  <Check size={28} className="text-red" />
                </div>
                <h2 className="font-display text-5xl md:text-6xl text-bone mb-4">
                  REQUEST RECEIVED.
                </h2>
                <p className="text-bone/60 mb-2">We'll get back to you shortly.</p>
                {selectedBranchData && (
                  <p className="text-sm text-ash mt-4">
                    Location: FlexFit {selectedBranchData.area}
                  </p>
                )}
                <Link
                  to="/"
                  className="mt-8 inline-flex items-center gap-2 text-sm text-red hover:text-red-bright transition-colors"
                >
                  Back to home
                  <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      ) : (
        <section className="pb-32 bg-ink-bg">
          <div className="container-fluid max-w-2xl">

            {/* Step 01 */}
            <Reveal>
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-display text-5xl text-ink-border">01</span>
                  <span className="label-text text-red">CHOOSE YOUR LOCATION</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {branches.map((branch) => (
                    <button
                      key={branch.id}
                      onClick={() => setSelectedBranch(branch.id)}
                      className={`text-left p-6 border transition-all duration-300 ${
                        selectedBranch === branch.id
                          ? 'border-red bg-red/5'
                          : 'border-ink-border hover:border-ash'
                      }`}
                    >
                      <span className="font-display text-2xl text-bone block">
                        {branch.area.toUpperCase()}
                      </span>
                      <span className="text-xs text-ash">{branch.city}, Pakistan</span>
                      {selectedBranch === branch.id && (
                        <span className="text-xs text-red mt-2 block">SELECTED</span>
                      )}
                    </button>
                  ))}
                </div>
                {selectedBranchData && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-bone/60">
                    <MapPin size={14} className="text-red" />
                    SELECTED LOCATION: FLEXFIT GYM {selectedBranchData.area.toUpperCase()}
                  </div>
                )}
              </div>
            </Reveal>

            {/* Step 02 */}
            <Reveal delay={100}>
              <div className="mb-16">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-display text-5xl text-ink-border">02</span>
                  <span className="label-text text-red">YOUR DETAILS</span>
                </div>
                <div className="space-y-6">
                  <FormField
                    label="Full Name"
                    id="name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                  />
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Phone"
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(v) => setForm({ ...form, phone: v })}
                      required
                    />
                    <FormField
                      label="Email"
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                      required
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Step 03 */}
            <Reveal delay={200}>
              <div className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-display text-5xl text-ink-border">03</span>
                  <span className="label-text text-red">VISIT DETAILS</span>
                </div>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      label="Preferred Date"
                      id="date"
                      type="date"
                      value={form.date}
                      onChange={(v) => setForm({ ...form, date: v })}
                      required
                    />
                    <FormField
                      label="Preferred Time"
                      id="time"
                      type="time"
                      value={form.time}
                      onChange={(v) => setForm({ ...form, time: v })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block label-text text-ash mb-3">INTERESTED IN</label>
                    <div className="flex flex-wrap gap-2">
                      {['Gym Visit', 'Membership', 'General Inquiry'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setForm({ ...form, interest: opt })}
                          className={`px-5 py-2.5 text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                            form.interest === opt
                              ? 'bg-red text-bone'
                              : 'border border-ink-border text-bone/60 hover:border-red'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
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
                      className="w-full bg-transparent border border-ink-border px-4 py-3 text-bone focus:border-red outline-none transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!selectedBranch || !form.name || !form.phone || !form.email || !form.date || !form.time}
                className="group inline-flex items-center gap-2 px-8 py-4 bg-red text-bone text-sm font-semibold tracking-wide hover:bg-red-bright transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                REQUEST A VISIT
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              {!selectedBranch && (
                <p className="mt-4 text-xs text-ash">Please select a location to continue.</p>
              )}
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}

function FormField({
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
        className="w-full bg-transparent border border-ink-border px-4 py-3 text-bone focus:border-red outline-none transition-colors [color-scheme:dark]"
      />
    </div>
  );
}
