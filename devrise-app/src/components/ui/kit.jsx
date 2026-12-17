// 360DevRise UI kit: the small set of building blocks every page is made of.
// One place for spacing, type and surfaces, so pages stay consistent and
// compact on phones. Keep it plain: no glows, no gradient text, no tilt.
import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { cx, buttonClass } from './kitStyles';


/* ── Layout ─────────────────────────────────────────────────────────── */

const TONES = {
  base: 'bg-background',
  raised: 'bg-surface',
  night: 'bg-night',
};
const WIDTHS = { sm: 'max-w-3xl', md: 'max-w-6xl', lg: 'max-w-7xl' };

// A page band: consistent padding (tighter on phones) and a centred container.
export const Section = ({ id, tone = 'base', width = 'md', divider = true, className, innerClassName, children, ...rest }) => (
  <section
    id={id}
    className={cx('relative scroll-mt-24 px-5 py-14 sm:px-6 md:py-24', TONES[tone], divider && 'border-t border-white/[0.06]', className)}
    {...rest}
  >
    <div className={cx('mx-auto', WIDTHS[width], innerClassName)}>{children}</div>
  </section>
);

// Small mono label above a heading: "01 / Services".
export const Eyebrow = ({ index, children, className }) => (
  <p className={cx('mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500 sm:text-xs', className)}>
    {index && <><span className="text-primary">{index}</span><span aria-hidden="true"> / </span></>}
    {children}
  </p>
);

// Eyebrow + heading + intro, with an optional action on the right (desktop).
export const SectionHeader = ({ index, eyebrow, title, intro, action, align = 'left', as: Tag = 'h2', id, className }) => (
  <div className={cx('mb-8 md:mb-12', align === 'center' ? 'mx-auto max-w-2xl text-center' : 'flex flex-col gap-5 md:flex-row md:items-end md:justify-between', className)}>
    <div className={align === 'center' ? '' : 'max-w-2xl'}>
      {(eyebrow || index) && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
      <Tag id={id} className="font-heading text-[1.9rem] font-bold leading-[1.08] text-white sm:text-4xl md:text-5xl">{title}</Tag>
      {intro && <p className="mt-4 text-base leading-relaxed text-gray-400 md:text-lg">{intro}</p>}
    </div>
    {action && <div className={cx('shrink-0', align === 'center' && 'mt-6')}>{action}</div>}
  </div>
);

// Top of an inner page. `kicker` sits inside the h1 (keeps the search phrase
// in the heading) but reads as a small label above the title.
export const PageHero = ({ kicker, title, intro, top, children, align = 'center', className }) => (
  <header className={cx('relative px-5 pb-10 pt-28 sm:px-6 md:pb-14 md:pt-36', className)}>
    <div className={cx('mx-auto max-w-6xl', align === 'center' && 'text-center')}>
      {top}
      <h1 className={cx('font-heading text-[2.6rem] font-bold leading-[1.02] text-white sm:text-6xl md:text-7xl', align === 'center' && 'mx-auto max-w-4xl')}>
        {kicker && <span className="mb-4 block font-mono text-[11px] font-normal uppercase leading-normal tracking-[0.14em] text-gray-500 sm:text-xs">{kicker}</span>}
        {title}
      </h1>
      {intro && <p className={cx('mt-5 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg', align === 'center' && 'mx-auto')}>{intro}</p>}
      {children && <div className="mt-8">{children}</div>}
    </div>
  </header>
);

// Row of small facts (label above value). Two columns on phones.
const STAT_COLS = { 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' };
export const StatStrip = ({ items, className }) => (
  <dl className={cx('grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-left', items.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2', STAT_COLS[items.length] || STAT_COLS[4], className)}>
    {items.map(({ label, value }) => (
      <div key={label} className="bg-card px-4 py-4 sm:px-5">
        <dt className="text-xs text-gray-500">{label}</dt>
        <dd className="mt-1 font-heading text-lg font-semibold leading-tight text-white sm:text-2xl">{value}</dd>
      </div>
    ))}
  </dl>
);

// Closing call-to-action panel; pass the buttons as children.
export const CtaBand = ({ title, text, children, className }) => (
  <div className={cx('rounded-3xl border border-white/10 bg-card px-5 py-10 text-center sm:px-10 sm:py-16', className)}>
    <h2 className="mx-auto max-w-2xl font-heading text-[1.9rem] font-bold leading-[1.1] text-white sm:text-5xl">{title}</h2>
    {text && <p className="mx-auto mt-4 max-w-xl text-gray-400">{text}</p>}
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>
  </div>
);

// Pill filter buttons (e.g. project categories). Scrolls sideways on phones.
export const FilterPills = ({ options, value, onChange, label = 'Filter' }) => (
  <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden">
    {options.map((o) => (
      <button
        key={o}
        type="button"
        aria-pressed={value === o}
        onClick={() => onChange(o)}
        className={cx('h-9 shrink-0 rounded-full border px-4 text-sm transition-colors', value === o ? 'border-white bg-white text-black' : 'border-white/15 text-gray-300 hover:border-white/40 hover:text-white')}
      >
        {o}
      </button>
    ))}
  </div>
);

/* ── Actions ────────────────────────────────────────────────────────── */

// One button for links (to), external links (href) and actions (onClick).
export const Button = ({ to, href, variant, size, className, arrow = false, children, ...rest }) => {
  const cls = buttonClass({ variant, size, className });
  const body = <>{children}{arrow && <ArrowUpRight size={16} aria-hidden="true" />}</>;
  if (to) return <Link to={to} className={cls} {...rest}>{body}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{body}</a>;
  return <button type="button" className={cls} {...rest}>{body}</button>;
};

// Inline text link with an arrow, for "View all ..." style actions.
export const TextLink = ({ to, href, children, className, ...rest }) => {
  const cls = cx('group inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-primary', className);
  const body = <>{children}<ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></>;
  return to ? <Link to={to} className={cls} {...rest}>{body}</Link> : <a href={href} className={cls} {...rest}>{body}</a>;
};

/* ── Surfaces ───────────────────────────────────────────────────────── */

// Flat card with a hairline border. `to` makes the whole card a link.
export const Card = ({ to, href, as: Tag = 'div', interactive, className, children, ...rest }) => {
  const cls = cx(
    'relative block rounded-2xl border border-white/10 bg-card p-5 sm:p-6',
    (to || href || interactive) && 'transition-colors duration-200 hover:border-white/25 hover:bg-card-hi',
    className,
  );
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <Tag className={cls} {...rest}>{children}</Tag>;
};

export const Tag = ({ children, className }) => (
  <span className={cx('inline-flex items-center rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-400', className)}>{children}</span>
);

// Square icon tile used at the top of cards.
export const IconTile = ({ icon: Icon, className, size = 18 }) => (
  <span className={cx('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white', className)}>
    <Icon size={size} aria-hidden="true" />
  </span>
);

/* ── Disclosure ─────────────────────────────────────────────────────── */

// Accessible FAQ list: one item open at a time, answers stay in the DOM.
export const Accordion = ({ items, defaultOpen = 0, className }) => {
  const [open, setOpen] = useState(defaultOpen);
  const base = useId();
  return (
    <div className={cx('divide-y divide-white/10 border-y border-white/10', className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panel = `${base}-p${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-start justify-between gap-6 py-4 text-left sm:py-5"
              >
                <span className="font-medium text-white sm:text-lg">{item.q}</span>
                <Plus size={18} className={cx('mt-1 shrink-0 text-gray-500 transition-transform duration-200', isOpen && 'rotate-45 text-primary')} aria-hidden="true" />
              </button>
            </h3>
            <div id={panel} hidden={!isOpen} className="pb-5 pr-8 leading-relaxed text-gray-400">{item.a}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ── Mobile helpers ─────────────────────────────────────────────────── */

// Horizontal snap row on phones, grid from `sm` up. Keeps long card lists short.
export const SnapRow = ({ className, children }) => (
  <div className={cx('-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden', className)}>
    {children}
  </div>
);
