import { useRef } from 'react';

const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Lightweight CSS tilt for cards. Replaces react-parallax-tilt, which measured
// every card on mount (one forced page layout per card, seconds of blocking on
// mobile) and on every touch and gyroscope event. This measures only while the
// mouse moves over a card, and does nothing on touch screens.
export const HoverTilt = ({ children, className, style, tiltMaxAngleX = 10, tiltMaxAngleY = 10, perspective = 1000, scale = 1, transitionSpeed = 400 }) => {
  const ref = useRef(null);
  if (!canHover) return <div className={className} style={style}>{children}</div>;

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(${perspective}px) rotateX(${(-y * 2 * tiltMaxAngleX).toFixed(2)}deg) rotateY(${(x * 2 * tiltMaxAngleY).toFixed(2)}deg) scale3d(${scale},${scale},${scale})`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ''; };

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transition: `transform ${transitionSpeed}ms cubic-bezier(.03,.98,.52,.99)`, transformStyle: 'preserve-3d' }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </div>
  );
};
