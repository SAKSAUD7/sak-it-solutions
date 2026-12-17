// Class helpers shared by the UI kit and pages (kept apart from kit.jsx so
// that file only exports components).
export const cx = (...parts) => parts.filter(Boolean).join(' ');

const BTN_BASE = 'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50';
const BTN_VARIANTS = {
  primary: 'bg-white text-black hover:bg-gray-200',
  brand: 'bg-primary text-white hover:bg-primary/90',
  secondary: 'border border-white/15 text-white hover:border-white/40 hover:bg-white/5',
  ghost: 'text-white hover:text-primary',
  whatsapp: 'bg-[#25D366] text-white hover:bg-[#1ebd5a]',
};
const BTN_SIZES = { sm: 'h-9 px-4 text-sm', md: 'h-11 px-5 text-sm sm:h-12 sm:px-6', lg: 'h-12 px-6 text-base sm:h-14 sm:px-8' };

export const buttonClass = ({ variant = 'primary', size = 'md', className } = {}) =>
  cx(BTN_BASE, BTN_VARIANTS[variant], BTN_SIZES[size], className);

// Width of one card in a SnapRow on phones (peeks the next card).
export const snapItem = 'w-[78%] shrink-0 snap-start sm:w-auto';
