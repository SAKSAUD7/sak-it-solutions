import { logEvent } from './analytics';
import { WHATSAPP_NUMBER } from '../data/growth';

// Funnel analytics for the growth tools. Never pass personal data here.
export const track = (tool, action, label) => logEvent(`Tool: ${tool}`, action, label);

export const whatsappUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Opens WhatsApp with the message. Must run inside the click/submit handler.
// If the browser blocks the new tab, open WhatsApp in the same tab instead,
// so a lead is never silently lost.
export const openWhatsApp = (text) => {
  const url = whatsappUrl(text);
  const win = window.open(url, '_blank');
  if (win) win.opener = null;
  else window.location.href = url;
};

// Formats a lead as a readable WhatsApp message, logs it and opens the chat.
// rows: [label, value] pairs; empty values are skipped.
export const sendLead = ({ source, title, rows }) => {
  const lines = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `*${label}:* ${String(value).trim()}`);
  const page = typeof window !== 'undefined' ? window.location.pathname : '';
  const text = `*${title}* 🚀\n_Source: ${source}${page ? ` (${page})` : ''}_\n\n${lines.join('\n')}`;
  logEvent('Lead', `${source} Submission`, source);
  openWhatsApp(text);
};

export const inr = (n) => '₹' + Math.round(n || 0).toLocaleString('en-IN');
