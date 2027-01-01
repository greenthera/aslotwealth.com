import Image from 'next/image';
import { ListIcon } from '@/components/services/icons';
import {
  DataTable,
  Divider,
  Faqs,
  IconList,
  InlineCta,
  Section,
  ServiceFrame,
  Steps,
  splitLead,
} from '@/components/services/parts';
import { PORTFOLIO_CURATION as S } from '@/lib/services/content';
import illoPlan from '@/assets/services/illo-plan.webp';
import teamPragnesh from '@/assets/services/team-pragnesh.jpg';
import teamSeema from '@/assets/services/team-seema.jpg';
import teamIshan from '@/assets/services/team-ishan.jpg';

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

const PortfolioCurationPage = () => (
  <ServiceFrame
    slug={S.slug}
    name={S.name}
    headline={S.headline}
    button={S.button}
    illustration={illoPlan}
    toc={TOC}
    intro={S.intro}
  >
    {/* 1 · What we understand */}
    <Section id={S.understand.id} title={S.understand.title}>
      <IconList items={S.understand.items} icons={S.understand.icons} />
    </Section>

    <Divider />

    {/* 2 · How it works */}
    <Section id={S.how.id} title={S.how.title} alt>
      <Steps steps={S.how.steps} />
    </Section>

    <Divider />

    {/* 3 · What a portfolio can include */}
    <Section id={S.blocks.id} title={S.blocks.title}>
      <DataTable head={S.blocks.head} rows={S.blocks.rows} />
    </Section>

    <Divider />

    {/* 4 · Why families choose us: reasons beside the team panel */}
    <Section id={S.why.id} title={S.why.title} alt>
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
    </Section>

    <InlineCta label={S.button} />

    <Divider />

    <Faqs faqs={S.faqs} />
  </ServiceFrame>
);

export default PortfolioCurationPage;
