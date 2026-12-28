import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Counter from '@/components/Counter';
import Reveal from '@/components/motion/Reveal';
import ServiceToc from '@/components/services/ServiceToc';
import { ListIcon, Sprout } from '@/components/services/icons';
import {
  SERVICES,
  SERVICES_HUB_PATH,
  SERVICE_DISCLOSURE,
  type IconName,
  type ParamExplained,
} from '@/lib/services/content';
import { TRUST_FOOTNOTE } from '@/lib/site';
import './service-page.css';

/**
 * Building blocks shared by every service page (approved design "Concept A").
 * A page = <ServiceFrame> around its own sections, so all service pages keep
 * the same hero, ribbon, index, stats, closing band, other services and
 * disclosure, and differ only in their content.
 */

const CONTACT = '/#contact';

/** Same figures, heading and footnote as the home page's "Trust, Measured". */
const FIGURES = [
  { value: 75, prefix: '₹', suffix: ' crore+', a11y: '₹75 crore or more', label: 'Assets Under Management' },
  { value: 250, prefix: '', suffix: '+', a11y: '250 or more', label: 'Happy Clients' },
  { value: 99, prefix: '', suffix: '%', a11y: '99 percent', label: 'Client Retention Rate' },
];

export const Cta = ({ label, variant = 'cta' }: { label: string; variant?: 'cta' | 'outline' }) => (
  <Button asChild variant={variant} size="lg">
    <Link prefetch={false} href={CONTACT}>
      {label}
      <ArrowRight aria-hidden="true" />
    </Link>
  </Button>
);

export const InlineCta = ({ label }: { label: string }) => (
  <div className="svc-inline-cta">
    <Cta label={label} />
  </div>
);

export const Divider = () => (
  <div className="svc-orn" role="separator">
    <Sprout />
  </div>
);

/** A content section: h2 (styled h3 size) plus its body. `alt` = sage panel. */
export const Section = ({
  id,
  title,
  alt = false,
  className = '',
  children,
}: {
  id: string;
  title: string;
  alt?: boolean;
  /** Extra class, e.g. "svc-feature" for the dark highlighted panel. */
  className?: string;
  children: React.ReactNode;
}) => (
  <section className={`svc-sec${alt ? ' alt' : ''}${className ? ` ${className}` : ''}`} id={id} aria-labelledby={`${id}-h`}>
    <h2 className="svc-h3" id={`${id}-h`}>{title}</h2>
    {children}
  </section>
);

/** "Portfolio overlap. We do not…" → bold first sentence, same words. */
export const splitLead = (text: string) => {
  const k = text.indexOf('. ');
  return k > 0 ? [text.slice(0, k + 1), text.slice(k + 2)] : [text, ''];
};

/** Icon list cards. `lead` bolds each item's first sentence. */
export const IconList = ({ items, icons, lead = false }: { items: string[]; icons: IconName[]; lead?: boolean }) => (
  <ul className="svc-icons">
    {items.map((t, i) => {
      const [first, rest] = splitLead(t);
      return (
        <li key={t}>
          <ListIcon name={icons[i]} />
          {lead ? (
            <span>
              <strong className="svc-il">{first}</strong> {rest}
            </span>
          ) : (
            <span>{t}</span>
          )}
        </li>
      );
    })}
  </ul>
);

/** Numbered steps. Steps without a title show the sentence alone. */
export const Steps = ({ steps }: { steps: { title?: string; text: string }[] }) => (
  <ol className="svc-steps">
    {steps.map((step, i) => (
      <li key={step.text}>
        <span className="svc-sn" aria-hidden="true">{i + 1}</span>
        <div>
          {step.title && <h3 className="svc-h4">{step.title}</h3>}
          <p className="svc-sd">{step.text}</p>
        </div>
      </li>
    ))}
  </ol>
);

/**
 * Table; on phones each row becomes a card. `numbered`: the first column is
 * a row number that shares the card's title bar with the second column.
 */
export const DataTable = ({ head, rows, numbered = false }: { head: string[]; rows: string[][]; numbered?: boolean }) => (
  <table className={`svc-table${numbered ? ' svc-table--num' : ''}`}>
    <thead>
      <tr>
        {head.map((h) => (
          <th key={h} scope="col">{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row) => (
        <tr key={row[0]}>
          {row.map((cell, i) => (
            <td key={i} data-label={head[i]}>{cell}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

/** Highlighted note: bold lead-in, then the rest of the same sentence group. */
export const Note = ({ lead, text }: { lead: string; text: string }) => (
  <p className="svc-note">
    <strong>{lead}</strong> {text}
  </p>
);

/** A phrase inside a paragraph that should link to another page (same words, no rewording). */
export type TextLink = { text: string; href: string };

/** Renders `p`, turning the first occurrence of each link's text into a link. */
const withLinks = (p: string, links: TextLink[]): React.ReactNode => {
  const link = links.find((l) => p.includes(l.text));
  if (!link) return p;
  const k = p.indexOf(link.text);
  return (
    <>
      {p.slice(0, k)}
      <Link prefetch={false} href={link.href} className="svc-link">{link.text}</Link>
      {withLinks(p.slice(k + link.text.length), links.filter((l) => l !== link))}
    </>
  );
};

export const Paragraphs = ({
  paras,
  className = 'svc-text',
  links = [],
}: {
  paras: string[];
  className?: string;
  links?: TextLink[];
}) => (
  <div className={className}>
    {paras.map((p) => (
      <p key={p}>{withLinks(p, links)}</p>
    ))}
  </div>
);

/**
 * Expandable explanations (native <details>, open without JS; the text is in
 * the HTML either way). Each title is an h3, led by an icon; `questions[i]`
 * is a one-line summary shown under the title.
 */
export const ParamsAccordion = ({
  items,
  questions,
  icons,
}: {
  items: ParamExplained[];
  questions: string[];
  /** One icon per item, shown in place of the number. */
  icons: IconName[];
}) => (
  <div className="svc-params">
    {items.map((p, i) => (
      <details key={p.n}>
        <summary>
          <ListIcon name={icons[i]} />
          <h3 className="svc-pt">{p.title}</h3>
          <span className="svc-pq">{questions[i]}</span>
          <i aria-hidden="true" />
        </summary>
        <dl>
          {p.parts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </details>
    ))}
  </div>
);

type Faq = { q: string; a: string };

const FaqList = ({ faqs }: { faqs: Faq[] }) => (
  <div className="svc-faq">
    {faqs.map((f) => (
      <details key={f.q}>
        <summary>
          <h3>{f.q}</h3>
          <i aria-hidden="true" />
        </summary>
        <p>{f.a}</p>
      </details>
    ))}
  </div>
);

/**
 * FAQs as native <details>; each question is an h3. Pass `groups` instead of
 * `faqs` when the document splits them under labels (e.g. "A. Investment and tax").
 */
export const Faqs = ({ faqs, groups }: { faqs?: Faq[]; groups?: { title: string; faqs: Faq[] }[] }) => (
  <Section id="faqs" title="FAQs">
    {groups ? (
      groups.map((g) => (
        <div key={g.title} className="svc-faq-group">
          <p className="svc-faq-gt">{g.title}</p>
          <FaqList faqs={g.faqs} />
        </div>
      ))
    ) : (
      <FaqList faqs={faqs ?? []} />
    )}
  </Section>
);

type FrameProps = {
  slug: string;
  name: string;
  headline: string;
  /** Hero and closing-band button label. */
  button: string;
  illustration: StaticImageData;
  toc: { id: string; label: string }[];
  intro: string[];
  /** Phrases in the intro that link to other pages. */
  introLinks?: TextLink[];
  /** The page's own sections (everything between the lead-in and the stats). */
  children: React.ReactNode;
};

/** Everything a service page shares around its own content. */
export const ServiceFrame = ({ slug, name, headline, button, illustration, toc, intro, introLinks = [], children }: FrameProps) => {
  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <div className="svc">
      {/* ── Hero ── */}
      <section className="svc-hero">
        <div className="container-page svc-hero-grid">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="svc-crumb">
                <li>
                  <Link prefetch={false} href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  {SERVICES_HUB_PATH ? (
                    <Link prefetch={false} href={SERVICES_HUB_PATH}>Services</Link>
                  ) : (
                    'Services'
                  )}
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{name}</li>
              </ol>
            </nav>
            <h1 className="svc-h1">{name}</h1>
            <p className="svc-sub">{headline}</p>
            <div className="svc-acts">
              <Cta label={button} />
            </div>
          </div>
          <figure className="svc-illo">
            <Image src={illustration} alt="" priority unoptimized />
          </figure>
        </div>
      </section>

      {/* ── Ribbon of the four services (decorative) ── */}
      <div className="svc-ribbon" aria-hidden="true">
        <div className="svc-ribbon-track">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy}>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Sprout />
                  {s.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container-page svc-layout">
        <ServiceToc items={toc} />

        <div className="svc-content">
          <Paragraphs paras={intro} className="svc-lead" links={introLinks} />
          {children}
        </div>
      </div>

      {/* ── Stats ── */}
      <section className="svc-band svc-stats" aria-labelledby="svc-stats-h">
        <div className="container-page">
          <p className="svc-label">Trust, Measured</p>
          <h2 className="svc-h2" id="svc-stats-h">Numbers that speak volumes about our commitment</h2>
          <Reveal className="svc-figs">
            {FIGURES.map((f) => (
              <div key={f.label} className="svc-fig">
                <p className="svc-v">
                  <Counter value={f.value} prefix={f.prefix} suffix={f.suffix} label={f.a11y} />
                </p>
                <p className="svc-k">{f.label}</p>
              </div>
            ))}
            <div className="svc-fig">
              <p className="svc-v">1989</p>
              <p className="svc-k">In practice since</p>
            </div>
          </Reveal>
          <p className="svc-foot">{TRUST_FOOTNOTE}</p>
        </div>
      </section>

      {/* ── Closing band ── */}
      <section className="svc-band svc-end-band">
        <div className="container-page svc-end">
          <h2 className="svc-h2">{headline}</h2>
          <Cta label={button} />
        </div>
      </section>

      {/* ── Other services (cards link once each page is built) ── */}
      <section className="svc-band svc-others" aria-labelledby="svc-oth-h">
        <div className="container-page">
          <div className="svc-oth-head">
            <div>
              <p className="svc-label">Services</p>
              <h2 className="svc-h2" id="svc-oth-h">Other services</h2>
            </div>
            <Button asChild variant="outline">
              <Link prefetch={false} href="/">
                <ArrowLeft aria-hidden="true" />
                Back to home
              </Link>
            </Button>
          </div>
          <div className="svc-oth">
            {others.map((s) => {
              const body = (
                <>
                  <h3 className="svc-t">{s.name}</h3>
                  <p className="svc-hl">{s.headline}</p>
                  <p className="svc-s">{s.description}</p>
                </>
              );
              return s.built ? (
                <Link key={s.slug} prefetch={false} href={s.href} className="svc-card">
                  {body}
                  <span className="svc-go">
                    Explore this service <ArrowRight aria-hidden="true" />
                  </span>
                </Link>
              ) : (
                <div key={s.slug} className="svc-card">
                  {body}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Disclosure from the document ── */}
      <div className="container-page svc-disc">
        {SERVICE_DISCLOSURE.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
};
