import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { m as motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { sendLead } from '../lib/leads';
import { serviceLabel } from '../data/inquiry';
import { ServiceFields } from './forms/ServiceFields';

const EMPTY = { name: '', contact: '', service: '', other: '', budget: '', timeline: '', companyName: '', details: '' };
const label = 'text-[10px] font-bold uppercase tracking-widest text-gray-500';
const field = 'w-full bg-card-hi border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors';

export const QuoteModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState(EMPTY);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  // Escape closes the popup.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendLead({
      source: 'Quote Modal',
      title: 'New Project Inquiry',
      rows: [
        ['Name', form.name],
        ['Company', form.companyName],
        ['Contact', form.contact],
        ['Service needed', serviceLabel(form.service, form.other)],
        ['Budget', form.budget],
        ['Timeline', form.timeline],
        ['Details', form.details],
      ],
    });
    setForm(EMPTY);
    onClose();
  };

  // Rendered into <body> so no parent transform or containment can clip it.
  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
          />

          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="quote-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg max-h-[92vh] overflow-y-auto bg-card border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl pointer-events-auto relative"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
              >
                <X size={16} />
              </button>

              <div className="mb-7 relative z-10">
                <h2 id="quote-title" className="font-heading text-3xl font-black uppercase text-white mb-2">Start a <span className="text-primary">Project</span></h2>
                <p className="text-gray-400 text-sm">Fill in the details and send them to us on WhatsApp. We reply within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="quote-name" className={label}>Your name</label>
                    <input id="quote-name" required type="text" autoComplete="name" value={form.name} onChange={set('name')} className={field} placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="quote-contact" className={label}>Phone / email</label>
                    <input id="quote-contact" required type="text" autoComplete="tel" value={form.contact} onChange={set('contact')} className={field} placeholder="+91 98765 43210" />
                  </div>
                </div>

                <ServiceFields value={form} onChange={setForm} idPrefix="quote" labelClass={label} fieldClass={field} />

                <div className="space-y-1.5">
                  <label htmlFor="quote-company" className={label}>Company / brand name <span className="normal-case tracking-normal text-gray-600">(optional)</span></label>
                  <input id="quote-company" type="text" autoComplete="organization" value={form.companyName} onChange={set('companyName')} className={field} placeholder="Acme Corp" />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-details" className={label}>Project details</label>
                  <textarea id="quote-details" required rows="3" value={form.details} onChange={set('details')} className={`${field} resize-none`} placeholder="Tell us about your project, timeline and goals..." />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-blue-500 text-white rounded-xl py-4 font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all"
                >
                  Send inquiry via WhatsApp <Send size={16} />
                </button>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
};
