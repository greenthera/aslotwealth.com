import { DataTable, Divider, Faqs, IconList, InlineCta, Paragraphs, Section, ServiceFrame } from '@/components/services/parts';
import { ListIcon } from '@/components/services/icons';
import { TAX_AND_SUCCESSION as S } from '@/lib/services/content';
import illoSuccession from '@/assets/services/illo-succession.svg';

const TOC = [
  { id: S.together.id, label: S.together.title },
  { id: S.succession.id, label: S.succession.title },
  { id: S.who.id, label: S.who.title },
  { id: 'faqs', label: 'FAQs' },
];

const TaxAndSuccessionPage = () => (
  <ServiceFrame
    slug={S.slug}
    name={S.name}
    headline={S.headline}
    button={S.button}
    illustration={illoSuccession}
    toc={TOC}
    intro={S.intro}
  >
    {/* 1 · Investment and tax, decided together (stage by stage) */}
    <Section id={S.together.id} title={S.together.title}>
      <DataTable head={S.together.head} rows={S.together.rows} />
    </Section>

    <InlineCta label={S.button} />

    <Divider />

    {/* 2 · Succession planning: the dark highlighted panel */}
    <Section id={S.succession.id} title={S.succession.title} className="svc-feature">
      <div className="svc-feature-row">
        <ListIcon name="scale" />
        <Paragraphs paras={S.succession.paras} className="svc-text svc-feature-text" />
      </div>
    </Section>

    <Divider />

    {/* 3 · Who this is for */}
    <Section id={S.who.id} title={S.who.title} alt>
      <IconList items={S.who.items} icons={S.who.icons} />
    </Section>

    <InlineCta label={S.button} />

    <Divider />

    <Faqs groups={S.faqGroups} />
  </ServiceFrame>
);

export default TaxAndSuccessionPage;
