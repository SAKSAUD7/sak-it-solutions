import { Helmet } from 'react-helmet-async';
import { SITE, ogImageFor } from '../data/seo';

// Title, description, canonical and share tags for one page, all from the
// same values (see src/data/seo.js). The prerendered HTML uses the same data.
export const PageMeta = ({ title, description, path, type = 'website', image }) => {
  const url = SITE + path;
  const img = SITE + (image || ogImageFor(path));
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
};
