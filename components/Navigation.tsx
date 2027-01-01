'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChartPie, ChevronDown, Globe, Landmark, Menu, MessageCircle, Phone, SearchCheck, X, type LucideIcon } from 'lucide-react';
import logo from '@/assets/images/logo.png';
import { Button } from '@/components/ui/button';
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, WA_DEFAULT } from '@/lib/site';
import { SERVICES } from '@/lib/services/content';

/**
 * Flat navigation, except "Services": it scrolls to the homepage section and
 * opens a small dropdown of the service pages (hover or keyboard focus).
 */

/** Service pages that exist, for the dropdown and the mobile sub-links. */
const SERVICE_LINKS = SERVICES.filter((s) => s.built);

/** One icon per service, matched to what it does. */
const SERVICE_ICON: Record<string, LucideIcon> = {
  'portfolio-curation': ChartPie,
  'mutual-fund-screening': SearchCheck,
  'tax-and-succession': Landmark,
  'nri-and-overseas-investing': Globe,
};

/** Section ids in document order, for the sliding active underline. */
const SECTION_FOR = new Map([
  ['services', '/#services'],
  ['about', '/#about'],
  ['team', '/#about'],
  ['process', '/#process'],
  ['stories', '/#stories'],
  ['insights', '/#insights'],
  ['contact', '/#contact'],
]);

/** Service icon in a soft circle; fills forest green on hover / current page. */
const ServiceIcon = ({ slug, small = false }: { slug: string; small?: boolean }) => {
  const Icon = SERVICE_ICON[slug];
  if (!Icon) return null;
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-forest/[0.07] text-forest transition-colors duration-200 group-hover/item:bg-forest group-hover/item:text-white group-aria-[current=page]/item:bg-forest group-aria-[current=page]/item:text-white ${small ? 'size-8' : 'mt-0.5 size-10'}`}
    >
      <Icon size={small ? 16 : 19} strokeWidth={1.7} />
    </span>
  );
};

const Navigation = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [sectionActive, setSectionActive] = useState('');

  const active = isHome
    ? sectionActive
    : pathname.startsWith('/blog')
      ? '/#insights'
      : pathname.startsWith('/services')
        ? '/#services'
        : '';

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [underline, setUnderline] = useState({ left: 0, width: 0, on: false });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowBar(y > 420);
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const ids = [...SECTION_FOR.keys()];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        });
        const first = ids.find((id) => inBand.has(id));
        setSectionActive(first ? SECTION_FOR.get(first)! : '');
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const el = active ? linkRefs.current[active] : null;
      if (!el) {
        setUnderline((u) => (u.on ? { ...u, on: false } : u));
        return;
      }
      /* Measure against the <nav>, not offsetLeft: the Services link sits inside
         its dropdown wrapper, so its offsetLeft would be 0 (under "About Us"). */
      const nav = el.closest('nav');
      const left = nav ? el.getBoundingClientRect().left - nav.getBoundingClientRect().left : el.offsetLeft;
      setUnderline({ left, width: el.offsetWidth, on: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [active, scrolled]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  /* Section links ("/#about") use prefetch={false}: in the GitHub Pages build
     (static export + base path) Next prefetches the homepage from a wrong URL,
     which logs a 404 in the console. The homepage is static, so it loads fast
     without prefetch. The "#…" never stays in the address bar — on the
     homepage this handler scrolls instead, and SectionScroll strips it. */
  const go = useCallback(
    (href: string) => (e: React.MouseEvent) => {
      setMobileOpen(false);
      if (!isHome || !href.startsWith('/#')) return;
      e.preventDefault();
      document.querySelector(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    },
    [isHome],
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-canvas/95 backdrop-blur-md transition-[height,border-color] duration-250 ease-soft-io ${scrolled ? 'border-b border-border' : 'border-b border-transparent'
          }`}
      >
        <div className="container-page">
          <div
            className={`flex items-center justify-between gap-6 transition-[height] duration-250 ease-soft-io ${scrolled ? 'h-16' : 'h-20'
              }`}
          >
            <Link prefetch={false} href="/#home" onClick={go('/#home')} className="flex items-center">
              {/* Shown at ~40px tall (~137px wide); sizes keeps the download small. */}
              <Image
                src={logo}
                alt="Aslot Wealth Advisor"
                className={`w-auto transition-[height] duration-250 ${scrolled ? 'h-8' : 'h-10'}`}
                sizes="140px"
                priority
              />
            </Link>

            <nav className="relative hidden items-center gap-5 lg:flex xl:gap-8" aria-label="Main">
              {NAV_LINKS.map((l) => {
                const link = (
                  <Link prefetch={false}
                    key={l.href}
                    ref={(el) => {
                      linkRefs.current[l.href] = el;
                    }}
                    href={l.href}
                    onClick={go(l.href)}
                    aria-current={active === l.href ? 'true' : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap py-1 text-[0.9375rem] transition-colors duration-150 ${active === l.href ? 'text-forest' : 'text-ink/70 hover:text-forest'
                      }`}
                  >
                    {l.label}
                    {l.href === '/#services' && (
                      <ChevronDown size={14} aria-hidden className="transition-transform duration-200 group-hover/svc:rotate-180 group-focus-within/svc:rotate-180" />
                    )}
                  </Link>
                );
                if (l.href !== '/#services' || !SERVICE_LINKS.length) return link;
                return (
                  <div key={l.href} className="group/svc relative">
                    {link}
                    {/* Dropdown: shown on hover or when a link inside has keyboard focus */}
                    <div className="invisible absolute left-1/2 top-full z-50 w-[26rem] -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within/svc:visible group-focus-within/svc:opacity-100 group-hover/svc:visible group-hover/svc:opacity-100">
                      <ul className="border border-border bg-canvas p-2 shadow-[0_24px_48px_-24px_rgba(3,81,39,0.35)]">
                        {SERVICE_LINKS.map((sv) => (
                          <li key={sv.slug}>
                            <Link
                              prefetch={false}
                              href={sv.href}
                              aria-current={pathname === sv.href.replace(/\/$/, '') || pathname === sv.href ? 'page' : undefined}
                              className="group/item flex items-start gap-3.5 border-l-2 border-transparent px-4 py-3 transition-colors duration-150 hover:border-marigold hover:bg-surface aria-[current=page]:border-forest aria-[current=page]:bg-surface"
                            >
                              <ServiceIcon slug={sv.slug} />
                              <span className="min-w-0">
                                <span className="block text-[0.9375rem] font-medium text-forest">{sv.name}</span>
                                <span className="mt-0.5 block font-serif text-[1.0625rem] italic leading-snug text-growth">{sv.headline}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}

              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-1 h-0.5 bg-forest transition-all duration-250 ease-soft-io"
                style={{
                  left: underline.left,
                  width: underline.width,
                  opacity: underline.on ? 1 : 0,
                }}
              />
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                className="flex size-10 items-center justify-center border border-border text-forest transition-colors duration-150 hover:border-forest hover:bg-forest hover:text-white"
              >
                <MessageCircle size={17} />
              </a>
              <Button variant="cta" asChild>
                <Link prefetch={false} href="/#contact" onClick={go('/#contact')}>
                  Schedule a Call
                </Link>
              </Button>
            </div>

            <button
              type="button"
              onClick={() => {
                setServicesOpen(false);
                setMobileOpen(true);
              }}
              className="-mr-2 flex size-11 items-center justify-center text-forest lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[70] flex flex-col bg-canvas lg:hidden">
          <div className="container-page flex h-20 shrink-0 items-center justify-between">
            <Image src={logo} alt="Aslot Wealth Advisor" className="h-9 w-auto" sizes="140px" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="-mr-2 flex size-11 items-center justify-center text-forest"
              aria-label="Close menu"
              autoFocus
            >
              <X size={24} />
            </button>
          </div>

          <nav className="container-page flex-1 overflow-y-auto" aria-label="Mobile">
            {NAV_LINKS.map((l) =>
              l.href === '/#services' && SERVICE_LINKS.length ? (
                <div key={l.href} className="border-b border-border">
                  {/* Tablet/phone: the service pages fold away under "Services" */}
                  <button
                    type="button"
                    onClick={() => setServicesOpen((o) => !o)}
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    className="flex w-full items-center justify-between py-5 text-left font-serif text-[1.625rem] text-forest"
                  >
                    {l.label}
                    <ChevronDown
                      size={22}
                      aria-hidden
                      className={`transition-transform duration-300 ease-soft-io ${servicesOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <div
                    id="mobile-services"
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-soft-io ${servicesOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <ul className="overflow-hidden" inert={!servicesOpen}>
                      {SERVICE_LINKS.map((sv) => (
                        <li key={sv.slug}>
                          <Link
                            prefetch={false}
                            href={sv.href}
                            onClick={() => setMobileOpen(false)}
                            className="ml-1 flex items-center gap-3 border-l-2 border-marigold/60 py-2.5 pl-4 text-[1.0625rem] text-ink/75 hover:text-forest"
                          >
                            <ServiceIcon slug={sv.slug} small />
                            {sv.name}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          prefetch={false}
                          href={l.href}
                          onClick={go(l.href)}
                          className="mb-5 ml-1 flex items-center gap-1.5 border-l-2 border-marigold/60 py-2.5 pl-4 text-[0.9375rem] font-semibold text-forest"
                        >
                          All services <span aria-hidden>→</span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              ) : (
                <Link prefetch={false}
                  key={l.href}
                  href={l.href}
                  onClick={go(l.href)}
                  className="block border-b border-border py-5 font-serif text-[1.625rem] text-forest"
                >
                  {l.label}
                </Link>
              ),
            )}
          </nav>

          <div className="container-page shrink-0 border-t border-border py-5">
            <Button variant="cta" size="lg" className="w-full" asChild>
              <Link prefetch={false} href="/#contact" onClick={go('/#contact')}>
                Schedule a Call
              </Link>
            </Button>
            <p className="meta mt-4 text-ink/60">
              Mon–Sat 10:30 AM–7:00 PM ·{' '}
              <a href={PHONE_HREF} className="tnum">
                {PHONE_DISPLAY}
              </a>
            </p>
          </div>
        </div>
      )}

      {/* Mobile action bar — appears once the hero CTAs scroll away. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-border bg-canvas transition-transform duration-250 ease-soft-io lg:hidden ${showBar && !mobileOpen ? 'translate-y-0' : 'translate-y-full'
          }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <a
          href={PHONE_HREF}
          className="flex min-h-[3.25rem] items-center justify-center gap-2 text-[0.9375rem] font-medium text-forest"
        >
          <Phone size={17} />
          Call
        </a>
        <a
          href={WA_DEFAULT}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[3.25rem] items-center justify-center gap-2 border-l border-border bg-marigold text-[0.9375rem] font-medium text-ink"
        >
          <MessageCircle size={17} />
          WhatsApp
        </a>
      </div>
    </>
  );
};

export default Navigation;
