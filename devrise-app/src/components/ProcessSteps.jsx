// The four-step process, shared by the home and About pages.
const STEPS = [
  { title: 'Discovery call', text: 'A free call about your goals, users and budget. You get a written scope and a fixed quote.' },
  { title: 'Design', text: 'Wireframes and a clickable design you approve before any code is written.' },
  { title: 'Build', text: 'Two-week sprints with a demo on a live link at the end of each one.' },
  { title: 'Launch & grow', text: 'We launch, set up analytics and SEO, and stay on for support and marketing.' },
];

export const ProcessSteps = () => (
  <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
    {STEPS.map((s, i) => (
      <li key={s.title} className="flex gap-4 bg-card p-5 sm:block sm:p-6">
        <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
        <div className="sm:mt-6">
          <h3 className="font-heading text-lg font-semibold text-white">{s.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{s.text}</p>
        </div>
      </li>
    ))}
  </ol>
);
