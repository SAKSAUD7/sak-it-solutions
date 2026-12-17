import { Fragment } from 'react';
import { Link } from 'react-router-dom';

// Visible breadcrumb trail. The matching BreadcrumbList schema is written into
// the static HTML by scripts/prerender.mjs.
export const Breadcrumbs = ({ items, className = '' }) => (
  <nav aria-label="Breadcrumb" className={`font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-gray-500 ${className}`}>
    {items.map((item, i) => (
      <Fragment key={item.label}>
        {i > 0 && <span className="mx-2" aria-hidden="true">/</span>}
        {item.to ? (
          <Link to={item.to} className="hover:text-white">{item.label}</Link>
        ) : (
          <span className="text-gray-300" aria-current="page">{item.label}</span>
        )}
      </Fragment>
    ))}
  </nav>
);
