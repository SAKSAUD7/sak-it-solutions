import { m as motion, AnimatePresence } from 'framer-motion';
import { SERVICE_GROUPS, BUDGETS, TIMELINES, OTHER } from '../../data/inquiry';

// Service (with "Other" + free text), budget and timeline fields shared by the
// quote popup and the Contact page. value = { service, other, budget, timeline }.
export const ServiceFields = ({ value, onChange, idPrefix, labelClass, fieldClass }) => {
  const set = (key) => (e) => onChange({ ...value, [key]: e.target.value });
  return (
    <>
      <div className="space-y-1.5">
        <label htmlFor={`${idPrefix}-service`} className={labelClass}>Service needed</label>
        <select id={`${idPrefix}-service`} required value={value.service} onChange={set('service')} className={`${fieldClass} appearance-none`}>
          <option value="" disabled>Select a service</option>
          {SERVICE_GROUPS.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.options.map((o) => <option key={o} value={o}>{o}</option>)}
            </optgroup>
          ))}
          <option value={OTHER}>{OTHER}</option>
        </select>
      </div>

      <AnimatePresence initial={false}>
        {value.service === OTHER && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-1.5 overflow-hidden">
            <label htmlFor={`${idPrefix}-other`} className={labelClass}>Tell us what you need</label>
            <input
              id={`${idPrefix}-other`}
              required
              autoFocus
              type="text"
              maxLength={200}
              value={value.other}
              onChange={set('other')}
              className={fieldClass}
              placeholder="e.g. a school management system, a 3D product configurator..."
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-budget`} className={labelClass}>Budget <span className="normal-case tracking-normal text-gray-600">(optional)</span></label>
          <select id={`${idPrefix}-budget`} value={value.budget} onChange={set('budget')} className={`${fieldClass} appearance-none`}>
            <option value="">Select a range</option>
            {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`${idPrefix}-timeline`} className={labelClass}>Timeline <span className="normal-case tracking-normal text-gray-600">(optional)</span></label>
          <select id={`${idPrefix}-timeline`} value={value.timeline} onChange={set('timeline')} className={`${fieldClass} appearance-none`}>
            <option value="">Select a timeline</option>
            {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>
    </>
  );
};
