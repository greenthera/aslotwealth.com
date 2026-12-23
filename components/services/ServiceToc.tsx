'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { items: { id: string; label: string }[] };

/**
 * "On this page" index. Plain anchor links, so it works without JS; the
 * script only marks the section currently in view. Sidebar on desktop,
 * a row of chips on tablets, hidden on phones (see service-page.css).
 */
const ServiceToc = ({ items }: Props) => {
  const [active, setActive] = useState('');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => !!el);

    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, [items]);

  // In the tablet chip row, keep the active chip in view (scrolls the row only).
  useEffect(() => {
    const nav = navRef.current;
    const link = nav?.querySelector<HTMLAnchorElement>('a[aria-current="true"]');
    if (!nav || !link || window.innerWidth > 1000) return;
    nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.clientWidth / 2, behavior: 'smooth' });
  }, [active]);

  return (
    <nav ref={navRef} className="svc-toc" aria-label="On this page">
      <p>On this page</p>
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>
          {i.label}
        </a>
      ))}
    </nav>
  );
};

export default ServiceToc;
