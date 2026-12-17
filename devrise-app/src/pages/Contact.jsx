import { useState, useEffect } from 'react';
import { m as motion } from 'framer-motion';
import { Phone, Send, MessageCircle } from 'lucide-react';
import { sendLead } from '../lib/leads';
import { serviceLabel } from '../data/inquiry';
import { ServiceFields } from '../components/forms/ServiceFields';
import { PageMeta } from '../components/PageMeta';
import { PAGES } from '../data/seo';
import { TeamContactCards, OfficeCard, ContactFaq } from '../components/contact/ContactExtras';
import { PageHero, Button } from '../components/ui/kit';

export const Contact = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    service: '', other: '', budget: '', timeline: '', details: '',
  });
  const set = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    sendLead({
      source: 'Contact Form',
      title: 'New Contact Form Inquiry',
      rows: [
        ['Name', `${formData.firstName} ${formData.lastName}`],
        ['Email', formData.email],
        ['Phone / WhatsApp', formData.phone],
        ['Service needed', serviceLabel(formData.service, formData.other)],
        ['Budget', formData.budget],
        ['Timeline', formData.timeline],
        ['Details', formData.details],
      ],
    });
  };

  const label = 'text-sm font-medium text-gray-300';
  const field = 'w-full min-w-0 h-12 bg-white/[0.04] border border-white/10 rounded-xl px-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/60 transition-colors';

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="min-h-screen bg-background">
      <PageMeta {...PAGES.contact} />

      <PageHero
        align="left"
        kicker="Contact 360DevRise · Frazer Town, Bangalore"
        title="Let's build something useful"
        intro="Tell us about your website, app or marketing project. We reply within 24 hours, usually much faster on WhatsApp."
        className="!pb-8 md:!pb-12"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="https://wa.me/917411091256" target="_blank" rel="noreferrer" data-track="Contact hero" variant="whatsapp">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp +91 74110 91256
          </Button>
          <Button variant="secondary" href="tel:+917411091256" data-track="Contact hero">
            <Phone size={16} aria-hidden="true" /> Call us
          </Button>
        </div>
      </PageHero>

      <section className="px-5 pb-14 sm:px-6 md:pb-24" aria-label="Contact options">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">

          {/* Contact form: first on phones, right column on desktop */}
          <div className="h-fit min-w-0 rounded-2xl border border-white/10 bg-card p-5 sm:p-8 lg:sticky lg:top-28 lg:order-last">
            <h2 className="font-heading text-2xl font-semibold text-white">Send an enquiry</h2>
            <p className="mt-1 mb-6 text-sm text-gray-400">Your message opens in WhatsApp, ready to send. We reply within 24 hours.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-first" className={label}>First name</label>
                  <input id="contact-first" required type="text" autoComplete="given-name" value={formData.firstName} onChange={set('firstName')} className={field} placeholder="Your first name" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-last" className={label}>Last name</label>
                  <input id="contact-last" required type="text" autoComplete="family-name" value={formData.lastName} onChange={set('lastName')} className={field} placeholder="Your last name" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className={label}>Email</label>
                  <input id="contact-email" required type="email" autoComplete="email" value={formData.email} onChange={set('email')} className={field} placeholder="you@company.com" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className={label}>Phone / WhatsApp <span className="font-normal text-gray-500">(optional)</span></label>
                  <input id="contact-phone" type="tel" autoComplete="tel" value={formData.phone} onChange={set('phone')} className={field} placeholder="+91 98765 43210" />
                </div>
              </div>

              <ServiceFields value={formData} onChange={setFormData} idPrefix="contact" labelClass={label} fieldClass={field} />

              <div className="space-y-1.5">
                <label htmlFor="contact-details" className={label}>Project details</label>
                <textarea id="contact-details" required rows={4} value={formData.details} onChange={set('details')} className={`${field} h-auto resize-none py-3`} placeholder="Your goals, the features you need and any deadlines" />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send via WhatsApp <Send size={16} aria-hidden="true" />
              </Button>
            </form>
          </div>

          <div className="min-w-0 space-y-8">
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-card p-5 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-white">S</span>
              <div className="min-w-0 flex-1">
                <h2 className="font-heading text-lg font-semibold text-white">Saud Ali Khan</h2>
                <p className="text-sm text-gray-500">Founder · replies personally</p>
              </div>
              <a href="tel:+917411091256" className="hidden text-sm text-gray-300 hover:text-white sm:block" data-track="Contact founder card">+91 74110 91256</a>
            </div>
            <TeamContactCards />
            <OfficeCard />
          </div>
        </div>
        <ContactFaq />
      </section>
    </motion.div>
  );
};
