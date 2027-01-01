import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import { SERVICES } from '@/lib/services/content';
import illoPlan from '@/assets/services/illo-plan.webp';
import illoScreen from '@/assets/services/illo-screen.webp';
import illoSuccession from '@/assets/services/illo-succession.webp';
import illoGlobe from '@/assets/services/illo-globe.webp';

/** Each service page's hero illustration, reused on its card. */
const ILLUSTRATION: Record<string, StaticImageData> = {
  'portfolio-curation': illoPlan,
  'mutual-fund-screening': illoScreen,
  'tax-and-succession': illoSuccession,
  'nri-and-overseas-investing': illoGlobe,
};

/**
 * Homepage "Services" section: one card per service page. Name, headline and
 * summary come from the content document (SERVICES), so the cards stay in step
 * with the pages. Only services whose page is built are shown.
 */
const ServicesSection = () => {
  const services = SERVICES.filter((s) => s.built);
  if (!services.length) return null;

  return (
    <section id="services" className="section-y bg-surface">
      <div className="container-page">
        <Reveal>
          <p className="section-label text-growth">Services</p>
          <h2 className="h2 mt-4 text-forest">How we can help</h2>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 80} className="flex">
              <Link
                prefetch={false}
                href={s.href}
                className="home-svc group relative flex w-full flex-col overflow-hidden border border-border bg-canvas transition-[transform,box-shadow,border-color] duration-300 ease-soft-io hover:-translate-y-1 hover:border-forest/30 hover:shadow-[0_24px_40px_-30px_rgba(3,81,39,0.55)]"
              >
                {/* gold rule that runs the full width on hover */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 z-10 h-[3px] w-14 bg-marigold transition-[width] duration-500 ease-soft-io group-hover:w-full"
                />
                {ILLUSTRATION[s.slug] && (
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <Image
                      src={ILLUSTRATION[s.slug]}
                      alt=""
                      unoptimized
                      className="h-full w-full object-cover transition-transform duration-500 ease-soft-io group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-serif text-[1.75rem] font-medium leading-tight text-forest">
                    {s.name}
                  </h3>
                  <p className="mt-2 font-serif text-[1.25rem] italic leading-snug text-growth">
                    {s.headline}
                  </p>
                  <p className="mb-6 mt-4 text-[1.0625rem] leading-[1.7] text-ink/70">{s.description}</p>
                  {/* Solid marigold button, same look as the site's CTA buttons.
                      A span, not a <button>: the whole card is already the link. */}
                  <span className="mt-auto inline-flex h-11 w-fit items-center gap-2 self-start rounded-sm bg-marigold px-5 text-[0.9375rem] font-medium text-ink transition-colors duration-150 group-hover:bg-marigold/85">
                    Explore this service
                    <ArrowRight
                      size={17}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ServicesSection;
