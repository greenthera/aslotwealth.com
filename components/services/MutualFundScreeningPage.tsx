import {
  DataTable,
  Divider,
  Faqs,
  IconList,
  InlineCta,
  Note,
  Paragraphs,
  ParamsAccordion,
  Section,
  ServiceFrame,
  Steps,
} from '@/components/services/parts';
import { MUTUAL_FUND_SCREENING as S, type IconName } from '@/lib/services/content';
import illoScreen from '@/assets/services/illo-screen.webp';

const TOC = [
  { id: S.parameters.id, label: S.parameters.title },
  { id: S.beyond.id, label: S.beyond.title },
  { id: S.after.id, label: S.after.title },
  { id: S.explained.id, label: S.explained.title },
  { id: S.why.id, label: S.why.title },
  { id: 'faqs', label: 'FAQs' },
];

/** The three figures of the imaginary fund in the explained intro (same numbers as the text). */
const EXAMPLE_FIGS: [string, string][] = [
  ['14%', 'Imaginary fund'],
  ['12%', 'Benchmark'],
  ['6.5%', 'Risk-free'],
];

/** "The question it answers" column, shown under each parameter in the explained list. */
const QUESTIONS = S.parameters.rows.map((r) => r[2]);

/** One icon per parameter, in table order, matched to what each one measures. */
const PARAM_ICONS: IconName[] = [
  'tag', //       1 Portfolio match with SEBI category and mandate (is it what the label says)
  'updown', //    2 Upside and downside capture
  'repeat', //    3 Rolling returns against the benchmark
  'rank', //      4 Quartile consistency against peers
  'gauge', //     5 Sharpe ratio (return for total risk)
  'trendDown', // 6 Sortino ratio (downside risk only)
  'spark', //     7 Alpha (what the manager added)
  'bell', //      8 Standard deviation (spread of returns)
  'pulse', //     9 Beta (reaction to market moves)
  'target', //   10 Treynor ratio (return for market risk)
  'percent', //  11 Expense ratio
  'copy', //     12 R-squared (does it copy the index)
];

const MutualFundScreeningPage = () => (
  <ServiceFrame
    slug={S.slug}
    name={S.name}
    headline={S.headline}
    button={S.button}
    illustration={illoScreen}
    toc={TOC}
    intro={S.intro}
  >
    {/* 1 · The 12 parameters we check */}
    <Section id={S.parameters.id} title={S.parameters.title}>
      <DataTable head={S.parameters.head} rows={S.parameters.rows} numbered />
    </Section>

    <Divider />

    {/* 2 · A check beyond the scheme itself */}
    <Section id={S.beyond.id} title={S.beyond.title} alt>
      <IconList items={S.beyond.items} icons={S.beyond.icons} lead />
    </Section>

    <Divider />

    {/* 3 · What happens after the screen, then what the screen cannot do */}
    <Section id={S.after.id} title={S.after.title}>
      <Steps steps={S.after.steps.map((text) => ({ text }))} />
      <Note lead={S.note.lead} text={S.note.text} />
    </Section>

    <InlineCta label={S.button} />

    <Divider />

    {/* 4 · The 12 parameters explained */}
    <Section id={S.explained.id} title={S.explained.title} className="svc-feature">
      <Paragraphs paras={[S.explained.intro[0]]} className="svc-text svc-params-intro" />
      {/* the imaginary fund used in the sums, with its three figures pulled out */}
      <div className="svc-example">
        <div className="svc-ex-figs" aria-hidden="true">
          {EXAMPLE_FIGS.map(([v, k]) => (
            <div key={k}><span>{v}</span><small>{k}</small></div>
          ))}
        </div>
        <p>{S.explained.intro[1]}</p>
      </div>
      <ParamsAccordion items={S.explained.items} questions={QUESTIONS} icons={PARAM_ICONS} />
    </Section>

    <Divider />

    {/* 5 · Why we use all 12 together */}
    <Section id={S.why.id} title={S.why.title}>
      <Paragraphs paras={S.why.paras} />
    </Section>

    <InlineCta label={S.buttonSecondary} />

    <Divider />

    <Faqs faqs={S.faqs} />
  </ServiceFrame>
);

export default MutualFundScreeningPage;
