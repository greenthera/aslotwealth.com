import { Divider, Faqs, IconList, InlineCta, Paragraphs, Section, ServiceFrame } from '@/components/services/parts';
import { ListIcon } from '@/components/services/icons';
import { NRI_AND_OVERSEAS as S } from '@/lib/services/content';
import illoGlobe from '@/assets/services/illo-globe.webp';

const TOC = [
  { id: S.nriDesk.id, label: S.nriDesk.title },
  { id: S.abroad.id, label: S.abroad.title },
  { id: S.eb5.id, label: S.eb5.title },
  { id: S.foreign.id, label: S.foreign.title },
  { id: S.who.id, label: S.who.title },
  { id: 'faqs', label: 'FAQs' },
];

const NriAndOverseasPage = () => (
  <ServiceFrame
    slug={S.slug}
    name={S.name}
    headline={S.headline}
    button={S.button}
    illustration={illoGlobe}
    toc={TOC}
    intro={S.intro}
  >
    {/* Reply-time promise, right under the lead-in */}
    <p className="svc-reply">
      <ListIcon name="clock" />
      <span>
        <strong>{S.replyTime.lead}</strong> {S.replyTime.text}
      </span>
    </p>

    {/* 1 · NRI Wealth Desk */}
    <Section id={S.nriDesk.id} title={S.nriDesk.title}>
      <IconList items={S.nriDesk.items} icons={S.nriDesk.icons} />
    </Section>

    <Divider />

    {/* 2 · Investing outside India: for residents */}
    <Section id={S.abroad.id} title={S.abroad.title} alt>
      <IconList items={S.abroad.items} icons={S.abroad.icons} />
    </Section>

    <InlineCta label={S.button} />

    <Divider />

    {/* 3 · EB-5: the dark highlighted panel */}
    <Section id={S.eb5.id} title={S.eb5.title} className="svc-feature">
      <Paragraphs paras={S.eb5.paras} className="svc-text svc-feature-text svc-eb5-intro" />
      <IconList items={S.eb5.items} icons={S.eb5.icons} />
    </Section>

    <Divider />

    {/* 4 · Foreign organisations investing in India */}
    <Section id={S.foreign.id} title={S.foreign.title}>
      <Paragraphs paras={S.foreign.paras} />
    </Section>

    <Divider />

    {/* 5 · Who this is for */}
    <Section id={S.who.id} title={S.who.title} alt>
      <IconList items={S.who.items} icons={S.who.icons} />
    </Section>

    <InlineCta label={S.button} />

    <Divider />

    <Faqs groups={S.faqGroups} />
  </ServiceFrame>
);

export default NriAndOverseasPage;
