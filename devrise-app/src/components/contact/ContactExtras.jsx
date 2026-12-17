import { m as motion } from 'framer-motion';
import { Code2, TrendingUp, Bot, MapPin, Clock, Mail, Navigation, MessageCircle } from 'lucide-react';
import { SectionHeader, Accordion } from '../ui/kit';
import { teams } from '../../data/teams';
import { contactFaqs } from '../../data/contactFaqs';
import { whatsappUrl } from '../../lib/leads';

const TEAM_STYLE = {
  engineering: { icon: Code2, text: 'text-primary', ring: 'hover:border-primary/50', bg: 'bg-primary/10' },
  growth: { icon: TrendingUp, text: 'text-secondary', ring: 'hover:border-secondary/50', bg: 'bg-secondary/10' },
  ai: { icon: Bot, text: 'text-accent', ring: 'hover:border-accent/50', bg: 'bg-accent/10' },
};

// One WhatsApp shortcut per team, with the message addressed to that team.
export const TeamContactCards = () => (
  <div>
    <h2 className="mb-1 font-heading text-xl font-semibold text-white">Talk to the right team</h2>
    <p className="mb-6 text-sm text-gray-400">Pick the team that owns what you need. Your WhatsApp message goes straight to them.</p>
    <div className="space-y-3">
      {teams.map((t, i) => {
        const st = TEAM_STYLE[t.id] || TEAM_STYLE.engineering;
        const Icon = st.icon;
        return (
          <motion.a
            key={t.id}
            href={whatsappUrl(`Hi 360DevRise, I'd like to talk to your ${t.name} about: `)}
            target="_blank"
            rel="noreferrer"
            data-track={`Contact team - ${t.name}`}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-card p-4 transition-all ${st.ring}`}
          >
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${st.bg}`}><Icon size={22} className={st.text} /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-white">{t.name}</span>
              <span className="block truncate text-sm text-gray-400">{t.tagline}</span>
            </span>
            <MessageCircle size={18} className="shrink-0 text-gray-500 transition-colors group-hover:text-[#25D366]" aria-hidden="true" />
          </motion.a>
        );
      })}
    </div>
  </div>
);

const ADDRESS = 'MM Road, Pulikeshi Nagar, Frazer Town, Bengaluru, Karnataka 560005';
const MAPS_QUERY = encodeURIComponent('360DevRise, MM Road, Frazer Town, Bengaluru 560005');

export const OfficeCard = () => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-card">
    <div className="space-y-4 p-5 sm:p-6">
      <h2 className="font-heading text-xl font-semibold text-white">Visit or call</h2>
      <p className="flex items-start gap-3 text-gray-300"><MapPin size={18} className="mt-1 shrink-0 text-gray-500" /> {ADDRESS}</p>
      <p className="flex items-start gap-3 text-gray-300"><Clock size={18} className="mt-1 shrink-0 text-gray-500" /> Monday to Saturday, 10:00–18:00 IST · Sunday closed</p>
      <a href="mailto:saksaud29@gmail.com" className="flex items-center gap-3 text-gray-300 transition-colors hover:text-white"><Mail size={18} className="shrink-0 text-gray-500" /> saksaud29@gmail.com</a>
      <p className="rounded-2xl border border-secondary/20 bg-secondary/10 px-4 py-3 text-sm text-gray-300">We reply within 24 hours, usually much faster on WhatsApp.</p>
      <a href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5">
        <Navigation size={14} /> Get directions
      </a>
    </div>
    <iframe
      title="360DevRise office location on Google Maps"
      src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-52 w-full border-0 grayscale-[30%] sm:h-64"
    />
  </div>
);

export const ContactFaq = () => (
  <section className="mx-auto mt-14 grid max-w-6xl gap-8 md:mt-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16" aria-labelledby="contact-faq-heading">
    <SectionHeader id="contact-faq-heading" eyebrow="Questions" title="Before you reach out" className="mb-0 md:mb-0" />
    <Accordion items={contactFaqs} />
  </section>
);
