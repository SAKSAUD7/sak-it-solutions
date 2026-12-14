import { Link } from 'react-router-dom';

// Groups of related internal links (solutions, guides, services, tools),
// shown near the end of a page. Empty groups are skipped.
export const RelatedLinks = ({ groups, className = '' }) => {
  const shown = groups.filter((g) => g.links?.filter(Boolean).length);
  if (!shown.length) return null;
  return (
    <nav aria-label="Related pages" className={`mx-auto max-w-5xl px-6 ${className}`}>
      <div className="grid gap-8 rounded-3xl border border-white/10 bg-card p-8 md:grid-cols-2">
        {shown.map((g) => (
          <div key={g.heading}>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">{g.heading}</h2>
            <ul className="flex flex-wrap gap-2">
              {g.links.filter(Boolean).map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300 transition-colors hover:border-white/30 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
};
