import { useMemo, useState } from 'react';
import { m as motion } from 'framer-motion';
import { CalendarCheck, Clock, Globe } from 'lucide-react';

import { booking } from '../../data/growth';
import { sendLead, track } from '../../lib/leads';
import { Panel, Field, ToolHeader } from './ui';

const TOOL = 'Strategy Call';

// Current date/time parts in the agency's time zone.
const zonedParts = (date) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: booking.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(date).map((x) => [x.type, x.value]));
  return { ymd: `${p.year}-${p.month}-${p.day}`, hm: `${p.hour}:${p.minute}` };
};
// A slot in IST as a real instant (IST is UTC+5:30, no DST).
const slotInstant = (ymd, hm) => new Date(`${ymd}T${hm}:00+05:30`);

export const BookCall = () => {
  const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [now] = useState(() => Date.now());
  // A slot can be booked if it starts at least 1 hour from now.
  const open = (ymd, hm) => slotInstant(ymd, hm).getTime() > now + 60 * 60000;
  const days = useMemo(() => {
    const out = [];
    const base = new Date();
    for (let i = 0; out.length < booking.daysAhead && i < 30; i++) {
      const d = new Date(base.getTime() + i * 86400000);
      const { ymd } = zonedParts(d);
      const weekday = new Date(`${ymd}T12:00:00+05:30`).getUTCDay();
      // Skip closed days and days with no bookable slot left (e.g. late today).
      if (!booking.closedWeekdays.includes(weekday) && booking.slots.some((s) => open(ymd, s))) out.push(ymd);
    }
    return out;
  }, [now]); // eslint-disable-line react-hooks/exhaustive-deps
  const [day, setDay] = useState(days[0]);
  const [slot, setSlot] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', needs: '', website: '' });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const available = booking.slots.filter((s) => open(day, s));
  const fmtDay = (ymd, opts) => new Date(`${ymd}T12:00:00+05:30`).toLocaleDateString('en-IN', { timeZone: booking.timeZone, ...opts });
  const local = (s) => slotInstant(day, s).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const showLocal = visitorTz !== booking.timeZone && visitorTz !== 'Asia/Calcutta';

  const submit = (e) => {
    e.preventDefault();
    if (form.website || !slot) return;
    sendLead({ source: TOOL, title: 'Strategy Call Request', rows: [
      ['Name', form.name], ['Email', form.email], ['Phone / WhatsApp', form.phone], ['Company', form.company],
      ['Requested slot', `${fmtDay(day, { weekday: 'long', day: 'numeric', month: 'long' })}, ${slot} IST (${booking.durationMin} min)`],
      ['Visitor time zone', visitorTz], ['Project', form.needs],
    ] });
    setSent(true);
  };

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <ToolHeader eyebrow={`Free · ${booking.durationMin} minutes`} title="Book a" accent="strategy call">
          Pick a time that suits you. We'll talk through your goals and leave you with a clear plan — whether or not you work with us.
        </ToolHeader>

        {sent ? (
          <Panel className="text-center">
            <CalendarCheck size={48} className="mx-auto mb-4 text-secondary" />
            <h3 className="font-heading text-3xl font-bold text-white">Request sent</h3>
            <p className="mx-auto mt-3 max-w-md text-gray-400">
              You asked for {fmtDay(day, { weekday: 'long', day: 'numeric', month: 'long' })} at {slot} IST. We'll confirm the slot on WhatsApp shortly — if WhatsApp didn't open, message us at +91 74110 91256.
            </p>
          </Panel>
        ) : (
          <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_400px]">
            <Panel>
              <h3 className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500"><CalendarCheck size={14} /> Choose a day</h3>
              <div className="-mx-2 flex gap-2 overflow-x-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {days.map((d) => (
                  <button key={d} type="button" onClick={() => { setDay(d); setSlot(''); track(TOOL, 'Pick day'); }} aria-pressed={d === day}
                    className={`flex w-20 flex-shrink-0 flex-col items-center rounded-2xl border py-3 transition-all ${d === day ? 'border-primary bg-primary/15 text-white' : 'border-white/10 text-gray-400 hover:text-white'}`}>
                    <span className="text-[11px] font-bold uppercase">{fmtDay(d, { weekday: 'short' })}</span>
                    <span className="font-heading text-2xl font-bold">{fmtDay(d, { day: 'numeric' })}</span>
                    <span className="text-[11px]">{fmtDay(d, { month: 'short' })}</span>
                  </button>
                ))}
              </div>
              <h3 className="mb-4 mt-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500"><Clock size={14} /> Choose a time (IST)</h3>
              {available.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {available.map((s) => (
                    <motion.button key={s} type="button" whileTap={{ scale: 0.95 }} onClick={() => { setSlot(s); track(TOOL, 'Pick slot'); }} aria-pressed={slot === s}
                      className={`rounded-xl border py-3 text-sm font-bold transition-all ${slot === s ? 'border-secondary bg-secondary/15 text-white' : 'border-white/10 text-gray-300 hover:border-white/30'}`}>
                      {s}{showLocal && <span className="block text-[10px] font-normal text-gray-500">{local(s)} your time</span>}
                    </motion.button>
                  ))}
                </div>
              ) : <p className="text-sm text-gray-500">No more slots today — please pick another day.</p>}
              {showLocal && <p className="mt-4 flex items-center gap-2 text-xs text-gray-500"><Globe size={13} /> Times shown in IST with your local time ({visitorTz}) below.</p>}
            </Panel>
            <Panel className="border-primary/30 bg-gradient-to-br from-primary/15 to-card">
              <div className="space-y-3">
                <Field label="Your name" required value={form.name} onChange={set('name')} autoComplete="name" />
                <Field label="Email" type="email" required value={form.email} onChange={set('email')} autoComplete="email" />
                <Field label="Phone / WhatsApp" type="tel" required pattern="[0-9+\s\-]{8,}" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                <Field label="Company (optional)" value={form.company} onChange={set('company')} autoComplete="organization" />
                <Field label="What do you want to build?" as="textarea" value={form.needs} onChange={set('needs')} />
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
                <button type="submit" disabled={!slot} className="w-full rounded-xl bg-white py-4 text-sm font-bold uppercase tracking-widest text-black transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40">
                  {slot ? `Request ${slot} IST` : 'Pick a time first'}
                </button>
                <p className="text-center text-xs text-gray-500">We confirm every booking personally on WhatsApp.</p>
              </div>
            </Panel>
          </form>
        )}
      </div>
    </section>
  );
};
