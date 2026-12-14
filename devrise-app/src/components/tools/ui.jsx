import { useState } from 'react';
import { Send } from 'lucide-react';

export const Panel = ({ className = '', children }) => (
  <div className={`rounded-[2rem] border border-white/10 bg-card p-6 sm:p-8 ${className}`}>{children}</div>
);

export const Option = ({ active, onClick, icon, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
      active ? 'border-primary bg-primary/15 text-white shadow-[0_0_24px_rgba(108,99,255,0.25)]' : 'border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/30 hover:text-white'
    }`}
  >
    {icon && <span className="text-xl">{icon}</span>}
    <span>{children}</span>
  </button>
);

export const Field = ({ label, ...props }) => (
  <label className="block">
    <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-gray-500">{label}</span>
    {props.as === 'textarea' ? (
      <textarea {...props} as={undefined} rows={3} className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white placeholder-gray-600 outline-none focus:border-primary" />
    ) : (
      <input {...props} className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white placeholder-gray-600 outline-none focus:border-primary" />
    )}
  </label>
);

// Name + phone (+ optional extras). Includes a hidden honeypot field for bots.
export const ContactForm = ({ cta = 'Send on WhatsApp', note, extra = [], onSubmit }) => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', message: '', website: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (form.website) return; // honeypot filled: ignore bot submission
    onSubmit(form);
  };
  return (
    <form onSubmit={submit} className="space-y-3">
      <Field label="Your name" required value={form.name} onChange={set('name')} autoComplete="name" />
      <Field label="Phone / WhatsApp" required type="tel" pattern="[0-9+\s\-]{8,}" value={form.phone} onChange={set('phone')} autoComplete="tel" />
      {extra.includes('email') && <Field label="Email" type="email" value={form.email} onChange={set('email')} autoComplete="email" />}
      {extra.includes('company') && <Field label="Company" value={form.company} onChange={set('company')} autoComplete="organization" />}
      {extra.includes('message') && <Field label="Anything else we should know? (optional)" as="textarea" value={form.message} onChange={set('message')} maxLength={500} />}
      <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-gray-200">
        {cta} <Send size={15} />
      </button>
      {note && <p className="text-center text-xs text-gray-500">{note}</p>}
    </form>
  );
};

// The page title on each tool page, so it is the h1.
export const ToolHeader = ({ eyebrow, title, accent, children }) => (
  <div className="mb-10 text-center md:mb-14">
    <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">{eyebrow}</div>
    <h1 className="font-heading text-4xl font-black uppercase tracking-tight sm:text-6xl">
      {title} <span className="text-gradient">{accent}</span>
    </h1>
    {children && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">{children}</p>}
  </div>
);
