import { logEvent } from './analytics';
import { WHATSAPP_NUMBER } from '../data/growth';

// Funnel analytics for the growth tools. Never pass personal data here.
export const track = (tool, action, label) => logEvent(`Tool: ${tool}`, action, label);

// Formats a lead as a readable WhatsApp message and opens the chat.
// rows: [label, value] pairs; empty values are skipped.
export const sendLead = ({ source, title, rows }) => {
  const lines = rows
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `*${label}:* ${value}`);
  const text = `*${title}* 🚀\n_Source: ${source}_\n\n${lines.join('\n')}`;
  logEvent('Lead', `${source} Submission`, source);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};

export const inr = (n) => '₹' + Math.round(n || 0).toLocaleString('en-IN');
