import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const BENEFITS = [
  'Identify your highest-ROI automation opportunities',
  'Receive a custom Digital Engine blueprint',
  '30-min strategy call with Sahil Sandh',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  bottleneck: string;
}

const initial: FormState = { name: '', email: '', company: '', bottleneck: '' };

const AuditSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.company.trim()) e.company = 'Required';
    if (form.bottleneck.trim().length < 10) e.bottleneck = 'Tell us a little more';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('audit_submissions').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        bottleneck: form.bottleneck.trim(),
        status: 'new',
      });
      if (error) throw error;
      setSubmitted(true);
      setForm(initial);
    } catch (err: any) {
      console.error('Audit submission failed', err);
      setSubmitError(
        err?.message || 'Something went wrong. Please try again in a moment.'
      );
    } finally {
      setLoading(false);
    }
  };

  const onChange = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };


  return (
    <section id="audit" className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div
          className="rounded-3xl border border-subtle overflow-hidden relative"
          style={{ background: 'var(--bg-surface)' }}
        >
          {/* Ambient glow */}
          <div
            className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.35), transparent 70%)' }}
          />

          <div className="relative grid lg:grid-cols-2 gap-12 p-8 md:p-14">
            {/* Left */}
            <div>
              <div className="font-body text-[12px] font-semibold tracking-[0.18em] uppercase mb-4"
                style={{ color: 'var(--accent-hover)' }}>
                Free Consultation
              </div>
              <h2
                className="font-display font-semibold text-t-primary leading-[1.12]"
                style={{ fontSize: 'clamp(28px, 4vw, 42px)' }}
              >
                Get your free{' '}
                <span className="gradient-text">Digital Engine Audit.</span>
              </h2>
              <p className="mt-5 text-t-secondary font-body text-lg leading-[1.7]">
                We analyse your current workflows and deliver a custom automation
                roadmap — free, no commitment, no agency fluff.
              </p>

              <ul className="mt-8 space-y-3.5">
                {BENEFITS.map((b, i) => (
                  <li
                    key={b}
                    className="flex items-start gap-3"
                    style={{
                      animation: 'fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both',
                      animationDelay: `${i * 120}ms`,
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(34,211,238,0.15)' }}
                    >
                      <Check className="w-3 h-3" style={{ color: 'var(--accent-cyan)' }} />
                    </span>
                    <span className="text-t-primary font-body text-[15px]">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 pt-6 border-t border-subtle">
                <div className="flex items-center gap-2 text-[13px] text-t-muted">
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-violet)' }} />
                  Trusted by founders in PropTech, Automotive & Fintech
                </div>
              </div>
            </div>

            {/* Right: form / success */}
            <div>
              {!submitted ? (
                <form
                  onSubmit={onSubmit}
                  className="gradient-card border border-subtle rounded-2xl p-6 md:p-8 space-y-5"
                  noValidate
                >
                  <Field label="Full Name" error={errors.name}>
                    <input
                      type="text"
                      value={form.name}
                      onChange={onChange('name')}
                      placeholder="Jane Doe"
                      className="input-x w-full rounded-xl px-4 py-3 text-[15px]"
                    />
                  </Field>
                  <Field label="Business Email" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={onChange('email')}
                      placeholder="jane@company.com"
                      className="input-x w-full rounded-xl px-4 py-3 text-[15px]"
                    />
                  </Field>
                  <Field label="Company / Business Name" error={errors.company}>
                    <input
                      type="text"
                      value={form.company}
                      onChange={onChange('company')}
                      placeholder="Acme Co."
                      className="input-x w-full rounded-xl px-4 py-3 text-[15px]"
                    />
                  </Field>
                  <Field label="What's your biggest manual bottleneck?" error={errors.bottleneck}>
                    <textarea
                      rows={4}
                      value={form.bottleneck}
                      onChange={onChange('bottleneck')}
                      placeholder="Our team spends hours on…"
                      className="input-x w-full rounded-xl px-4 py-3 text-[15px] resize-none"
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full gradient-cta text-white font-semibold rounded-xl py-3.5 shadow-button-cta hover:scale-[1.01] active:scale-[0.99] transition-transform flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        Request Free Audit
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  {submitError && (
                    <p className="text-center text-[12px] text-red-400 font-medium">
                      {submitError}
                    </p>
                  )}
                  <p className="text-center text-[12px] text-t-muted">
                    Response within 24 hours · No spam, ever.
                  </p>
                </form>

              ) : (
                <SuccessState />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Field: React.FC<{ label: string; error?: string; children: React.ReactNode }> = ({
  label,
  error,
  children,
}) => (
  <label className="block">
    <span className="font-mono-brand text-[11px] uppercase tracking-wider text-t-muted mb-2 block">
      {label}
    </span>
    {children}
    {error && (
      <span className="text-[12px] text-red-400 mt-1.5 block font-medium">
        {error}
      </span>
    )}
  </label>
);

const SuccessState: React.FC = () => (
  <div
    className="gradient-card border border-subtle rounded-2xl p-10 text-center animate-scale-in relative overflow-hidden"
    style={{ borderColor: 'rgba(52,211,153,0.35)' }}
  >
    <div
      className="absolute inset-0 opacity-20 pointer-events-none"
      style={{
        background: 'radial-gradient(circle at 50% 30%, rgba(52,211,153,0.3), transparent 60%)',
      }}
    />
    <svg
      width="88"
      height="88"
      viewBox="0 0 88 88"
      className="mx-auto mb-6 relative"
    >
      <circle
        cx="44"
        cy="44"
        r="40"
        fill="none"
        stroke="var(--accent-cyan)"
        strokeWidth="3"
        strokeDasharray="260"
        strokeDashoffset="260"
        style={{
          animation: 'drawCheck 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        }}
      />
      <path
        d="M28 46 L40 58 L62 34"
        fill="none"
        stroke="var(--accent-emerald)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="60"
        strokeDashoffset="60"
        style={{
          animation: 'drawCheck 0.5s cubic-bezier(0.16,1,0.3,1) 0.5s forwards',
        }}
      />
    </svg>
    <h3 className="font-display font-semibold text-2xl gradient-text mb-3">
      Engine Audit Requested
    </h3>
    <p className="text-t-secondary font-body text-[15px] leading-[1.65] max-w-sm mx-auto">
      Sahil Sandh will reach out within 24 hours with your personalised
      Digital Engine roadmap.
    </p>
  </div>
);

export default AuditSection;
