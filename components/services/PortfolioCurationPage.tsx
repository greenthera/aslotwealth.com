import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Counter from '@/components/Counter';
import Reveal from '@/components/motion/Reveal';
import ServiceToc from '@/components/services/ServiceToc';
import { ListIcon, Sprout } from '@/components/services/icons';
import { PORTFOLIO_CURATION as S, SERVICES, SERVICES_HUB_PATH, SERVICE_DISCLOSURE } from '@/lib/services/content';
import { TRUST_FOOTNOTE } from '@/lib/site';
import illoPlan from '@/assets/services/illo-plan.svg';
import teamPragnesh from '@/assets/services/team-pragnesh.jpg';
import teamSeema from '@/assets/services/team-seema.jpg';
import teamIshan from '@/assets/services/team-ishan.jpg';
import './service-page.css';

const CONTACT = '/#contact';

/** Same figures, heading and footnote as the home page's "Trust, Measured". */
const FIGURES = [
  { value: 75, prefix: '₹', suffix: ' crore+', a11y: '₹75 crore or more', label: 'Assets Under Management' },
  { value: 250, prefix: '', suffix: '+', a11y: '250 or more', label: 'Happy Clients' },
  { value: 99, prefix: '', suffix: '%', a11y: '99 percent', label: 'Client Retention Rate' },
];

/** Names, roles and credentials as on the home page's "Meet Our Team". Matched square head crops. */
const TEAM = [
  { name: 'Pragnesh Aslot', role: 'Founder · Since 1989', image: teamPragnesh },
  { name: 'Seema Aslot', role: 'Risk & Protection · Insurance desk since 1991', image: teamSeema },
  { name: 'Ishan Aslot', role: 'Steering the legacy to new age tech driven wealth management', image: teamIshan },
];

const TOC = [
  { id: S.understand.id, label: S.understand.title },
  { id: S.how.id, label: S.how.title },
  { id: S.blocks.id, label: S.blocks.title },
  { id: S.why.id, label: S.why.title },
  { id: 'faqs', label: 'FAQs' },
];

const Cta = ({ variant = 'cta' }: { variant?: 'cta' | 'outline' }) => (
  <Button asChild variant={variant} size="lg">
    <Link prefetch={false} href={CONTACT}>
      {S.button}
      <ArrowRight aria-hidden="true" />
    </Link>
  </Button>
);

const Divider = () => (
  <div className="svc-orn" role="separator">
    <Sprout />
  </div>
);

/** "You deal with the family… . Your contact is…" → bold first sentence, same words. */
const splitLead = (text: string) => {
  const k = text.indexOf('. ');
  return k > 0 ? [text.slice(0, k + 1), text.slice(k + 2)] : [text, ''];
};

const PortfolioCurationPage = () => {
  const others = SERVICES.filter((s) => s.slug !== S.slug);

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
                <li aria-current="page">{S.name}</li>
              </ol>
            </nav>
            <h1 className="svc-h1">{S.name}</h1>
            <p className="svc-sub">{S.headline}</p>
            <div className="svc-acts">
              <Cta />
            </div>
          </div>
          <figure className="svc-illo">
            <Image src={illoPlan} alt="" priority unoptimized />
          </figure>
        </div>
      </section>

      {/* ── Ribbon of the four services (decorative; the other pages are not built yet) ── */}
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
        <ServiceToc items={TOC} />

        <div className="svc-content">
          <div className="svc-lead">
            {S.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* 1 · What we understand */}
          <section className="svc-sec" id={S.understand.id} aria-labelledby={`${S.understand.id}-h`}>
            <h2 className="svc-h3" id={`${S.understand.id}-h`}>{S.understand.title}</h2>
            <ul className="svc-icons">
              {S.understand.items.map((t, i) => (
                <li key={t}>
                  <ListIcon name={S.understand.icons[i]} />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>

          <Divider />

          {/* 2 · How it works */}
          <section className="svc-sec alt" id={S.how.id} aria-labelledby={`${S.how.id}-h`}>
            <h2 className="svc-h3" id={`${S.how.id}-h`}>{S.how.title}</h2>
            <ol className="svc-steps">
              {S.how.steps.map((step, i) => (
                <li key={step.title}>
                  <span className="svc-sn" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="svc-h4">{step.title}</h3>
                    <p className="svc-sd">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <Divider />

          {/* 3 · What a portfolio can include */}
          <section className="svc-sec" id={S.blocks.id} aria-labelledby={`${S.blocks.id}-h`}>
            <h2 className="svc-h3" id={`${S.blocks.id}-h`}>{S.blocks.title}</h2>
            <table className="svc-table">
              <thead>
                <tr>
                  {S.blocks.head.map((h) => (
                    <th key={h} scope="col">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {S.blocks.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} data-label={S.blocks.head[i]}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <Divider />

          {/* 4 · Why families choose us */}
          <section className="svc-sec alt" id={S.why.id} aria-labelledby={`${S.why.id}-h`}>
            <h2 className="svc-h3" id={`${S.why.id}-h`}>{S.why.title}</h2>
            <div className="svc-fam">
              <ul className="svc-why">
                {S.why.items.map((t, i) => {
                  const [lead, rest] = splitLead(t);
                  return (
                    <li key={t}>
                      <ListIcon name={S.why.icons[i]} />
                      <span>
                        <b className="svc-wl">{lead}</b>
                        {rest && <span className="svc-wr"> {rest}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <aside className="svc-team" aria-label="The people">
                <p className="svc-tl">The people</p>
                {TEAM.map((m) => (
                  <div key={m.name} className="svc-tm">
                    <Image src={m.image} alt={m.name} sizes="72px" quality={75} />
                    <div>
                      <p className="svc-h4">{m.name}</p>
                      <p className="svc-tr">{m.role}</p>
                    </div>
                  </div>
                ))}
              </aside>
            </div>
          </section>

          <div className="svc-inline-cta">
            <Cta />
          </div>

          <Divider />

          {/* FAQs (native details: open and close without JS) */}
          <section className="svc-sec" id="faqs" aria-labelledby="faqs-h">
            <h2 className="svc-h3" id="faqs-h">FAQs</h2>
            <div className="svc-faq">
              {S.faqs.map((f) => (
                <details key={f.q}>
                  <summary>
                    <h3>{f.q}</h3>
                    <i aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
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
          <h2 className="svc-h2">{S.headline}</h2>
          <Cta />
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

export default PortfolioCurationPage;
