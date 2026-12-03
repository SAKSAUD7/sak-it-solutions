import { Suspense, useEffect, useRef, useState } from 'react';

// Mounts its children only when the section comes near the viewport, so the
// first render of a long page is just what the visitor sees. Search engines
// render with a very tall viewport, so every section still mounts for them.
export const LazySection = ({ children, minHeight = 700 }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShow(true); io.disconnect(); }
    }, { rootMargin: '150px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return (
    <div ref={ref} style={show ? undefined : { minHeight }}>
      {show && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  );
};
