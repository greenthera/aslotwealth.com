/**
 * Services content, word for word from "Aslot Wealth website content final.docx".
 * Do not reword here: change the document first, then copy the change across.
 *
 * SERVICES lists all four services (name, URL, headline, meta description).
 * Only the ones with `built: true` have a page yet; the others are shown
 * without a link so nothing points at a page that does not exist.
 * app/sitemap.ts reads this list, so a service enters the sitemap (with its
 * `updated` date) on the next build once it is marked built.
 */

export type ServiceSummary = {
  slug: string;
  name: string;
  /** Page URL from the document. */
  href: string;
  headline: string;
  /** The document's meta description, also used as the card summary. */
  description: string;
  /** true once the page is live: the card links to it and it goes in the sitemap. */
  built: boolean;
  /**
   * Last change to the page's content (YYYY-MM-DD), used as the sitemap's
   * lastModified. Set it when a page goes live; bump it when its content changes.
   */
  updated: string | null;
};

export const SERVICES: ServiceSummary[] = [
  {
    "slug": "portfolio-curation",
    "name": "Purpose-driven portfolio curation",
    "href": "/services/portfolio-curation/",
    "headline": "Your money has a job to do. We start by finding out what it is.",
    "description": "A portfolio built around your goals, cash flows and risk appetite, with one family team you deal with directly. AMFI-registered Mutual Fund Distributor, Surat.",
    "built": true,
    "updated": "2026-12-23"
  },
  {
    "slug": "mutual-fund-screening",
    "name": "Research-driven mutual fund screening",
    "href": "/services/mutual-fund-screening/",
    "headline": "Simple investments. Serious homework.",
    "description": "Past returns alone are a weak way to choose a fund. See the 12 parameters Aslot Wealth checks before suggesting a mutual fund scheme. AMFI-registered distributor.",
    "built": true,
    "updated": "2026-12-24"
  },
  {
    "slug": "tax-and-succession",
    "name": "Investment, tax and succession together",
    "href": "/services/tax-and-succession/",
    "headline": "Grow it, keep it and pass it on.",
    "description": "Investment and tax decided together, and succession planned early, for families and business owners.",
    "built": true,
    "updated": "2026-12-28"
  },
  {
    "slug": "nri-and-overseas-investing",
    "name": "NRI and overseas investing",
    "href": "/services/nri-and-overseas-investing/",
    "headline": "Money across borders, with someone who answers.",
    "description": "Help for NRIs and foreign investors investing in India, and for Indians investing abroad, including ODI and EB-5. We reply within 2 hours during our working day.",
    "built": true,
    "updated": "2026-12-28"
  }
];

/**
 * URL of the Services overview page, used by the service pages' breadcrumb.
 * null while that page does not exist: "Services" then shows as plain text
 * and is left out of the BreadcrumbList schema (Google requires a working URL
 * for every middle step). Set it, e.g. '/services', once the page is built:
 * the link and the schema step then appear on their own.
 */
export const SERVICES_HUB_PATH: string | null = null;

/** Disclosure the document places at the foot of every service page. */
export const SERVICE_DISCLOSURE = [
  "Aslot Wealth | AMFI-registered Mutual Fund Distributor | ARN-126127 Rita Aslot | LIC agents: Rita Aslot (LIC7212286F), Seema Aslot (LIC070752863)",
  "Mutual fund investments are subject to market risks, read all scheme related documents carefully. NCDs, bonds and AIFs carry credit, liquidity and market risk, and returns are not guaranteed. This page is general information, not investment, tax or legal advice, and is not an offer of any security. Tax rates are for tax year 2026-27 and may change."
];

export type Step = { title: string; text: string };
export type IconName = "calendar" | "home" | "briefcase" | "flow" | "wallet" | "gauge" | "users" | "scale" | "receipt" | "layers"
  | "tag" | "updown" | "repeat" | "rank" | "trendDown" | "spark" | "bell" | "pulse" | "target" | "percent" | "copy" | "globe" | "plane" | "send" | "doc" | "building" | "clock";

export const PORTFOLIO_CURATION = {
  slug: "portfolio-curation",
  name: "Purpose-driven portfolio curation",
  path: "/services/portfolio-curation",
  pageTitle: "Purpose-Driven Portfolio Curation in Surat | Aslot Wealth",
  metaDescription: "A portfolio built around your goals, cash flows and risk appetite, with one family team you deal with directly. AMFI-registered Mutual Fund Distributor, Surat.",
  headline: "Your money has a job to do. We start by finding out what it is.",
  intro: [
  "Aslot Wealth has worked with investors since 1989. We build portfolios around what the money is for:"
],
  button: "Start with a conversation",
  understand: {
    id: "understand",
    title: "What we understand before we suggest anything",
    items: [
  "Your goals, and the date each one falls due",
  "Your lifestyle and what it costs to run",
  "Your business and its working capital needs",
  "When cash comes in, and when it goes out",
  "What you already own, and why you bought it",
  "How much loss you can afford, and how much you can tolerate"
],
    icons: ["calendar", "home", "briefcase", "flow", "wallet", "gauge"] as IconName[],
  },
  how: {
    id: "how",
    title: "How it works",
    steps: [
  {
    "title": "Conversation",
    "text": "We meet, listen and complete your risk profile."
  },
  {
    "title": "Map",
    "text": "We lay out your existing holdings against your goals and cash flows."
  },
  {
    "title": "Shortlist",
    "text": "We suggest suitable products and explain the risk, cost, lock-in and tax of each."
  },
  {
    "title": "Build in stages",
    "text": "You invest over time, as your cash flows allow."
  },
  {
    "title": "Review",
    "text": "We go through the portfolio with you every six months and whenever your life or business changes."
  }
] as Step[],
  },
  blocks: {
    id: "blocks",
    title: "What a portfolio can include",
    head: [
  "Building block",
  "What it is typically used for",
  "Know this first"
],
    rows: [
  [
    "Mutual funds",
    "Long-term growth, and parking short-term money",
    "Value moves with the market"
  ],
  [
    "Listed NCDs and bonds",
    "Scheduled income",
    "The issuer can default; early exit may be difficult"
  ],
  [
    "Private credit and private equity AIFs",
    "Diversification for larger portfolios",
    "₹1 crore minimum for most investors; money is locked in for years"
  ],
  [
    "Start-up and private equity opportunities",
    "High-risk growth capital",
    "Total loss is possible; eligibility rules apply"
  ],
  [
    "Term insurance",
    "Protecting the family if you are not there",
    "It is protection, not an investment."
  ]
],
  },
  why: {
    id: "why",
    title: "Why families choose us",
    items: [
  "You deal with the family whose name is on the door. Your contact is not reassigned every time someone changes jobs.",
  "We have no in-house fund to sell. We choose from mutual funds, NCDs, bonds and AIFs offered by other companies. Life cover is arranged through LIC, starting with how much protection your family actually needs.",
  "We tell you how we are paid. Ask us what we earn on any product before you invest."
],
    icons: ["users", "scale", "receipt"] as IconName[],
  },
  faqs: [
  {
    "q": "What is purpose-driven portfolio curation?",
    "a": "Purpose-driven portfolio curation means choosing investments according to what the money is for and when it is needed, rather than starting with a product. Money needed in one year and money needed in fifteen years should not be invested the same way. At Aslot Wealth, goals, cash flows, existing holdings and risk appetite are recorded before any product is discussed."
  },
  {
    "q": "How is Aslot Wealth different from a bank’s wealth department?",
    "a": "The main difference is who you deal with. At a bank, your relationship manager can be transferred or change jobs. At Aslot Wealth you deal directly with the Aslot family, who have run the practice in Surat since 1989. We also have no fund of our own to promote. A large bank does offer things we do not, such as lending and a national branch network."
  },
  {
    "q": "Is there a minimum amount to start?",
    "a": "There is no fixed minimum for mutual funds, and many schemes accept small monthly SIPs. Some products set their own floor. A regular Alternative Investment Fund (AIF) needs at least ₹1 crore per investor under SEBI rules, although accredited investors are exempt from that minimum."
  },
  {
    "q": "Can you review investments I already hold elsewhere?",
    "a": "Yes, if you ask us to. We look at overlap, concentration, cost, liquidity, tax and whether each holding still serves a purpose. Sometimes the right answer is to change nothing, because exit loads and tax can cost more than the switch gains."
  },
  {
    "q": "Are NCDs tax-efficient?",
    "a": "Not automatically. Interest on a Non-Convertible Debenture (NCD) is taxed at your income slab rate, like fixed deposit interest. The advantage is in capital gains: a listed NCD sold after more than 12 months is generally taxed at 12.5% on the gain, without indexation. We make sure you get buy back opportunities after 12 months of holding with same coupon rate and yield to make it tax efficient. For an investor in the 30% slab, the split between interest and gain matters. A higher coupon also usually means higher credit risk."
  },
  {
    "q": "Who can invest in private credit, private equity or start-up opportunities?",
    "a": "These suit investors who can lock money away for years and absorb a loss. Regular AIFs need ₹1 crore per investor. Angel funds, which back start-ups, can take money only from accredited investors under current SEBI rules. We check eligibility and suitability first, and share documents privately, never as a public offer. The requirement of accredited investors under current SEBI rules is on hold till 31.3.2027."
  },
  {
    "q": "Do you guarantee returns?",
    "a": "No. Mutual funds, NCDs, bonds and AIFs all carry risk, and nobody can promise what a market-linked investment will earn. Treat any promise of guaranteed high returns as a warning sign. What we can commit to is a clear explanation of the risks and regular reviews."
  },
  {
    "q": "Do you serve clients across India and abroad?",
    "a": "Yes. We work with clients across India and around the world. We also help foreign individuals and organisations invest in India, subject to the rules that apply to them. KYC and most transactions can be completed online."
  }
],
};

export type ParamExplained = { n: number; title: string; parts: [string, string][] };

/** Service 2, word for word from the document. */
export const MUTUAL_FUND_SCREENING = {
  slug: "mutual-fund-screening",
  name: "Research-driven mutual fund screening",
  path: "/services/mutual-fund-screening",
  pageTitle: "Mutual Fund Selection on 12 Parameters | Aslot Wealth, Surat",
  metaDescription: "Past returns alone are a weak way to choose a fund. See the 12 parameters Aslot Wealth checks before suggesting a mutual fund scheme. AMFI-registered distributor.",
  headline: "Simple investments. Serious homework.",
  intro: [
    "A mutual fund is one of the simplest ways to own a diversified portfolio. Choosing one is harder, because there are many schemes and last year’s winner is always the easiest to sell.",
    "We screen every equity scheme on the same 12 parameters before we suggest it. A fund has to earn its place on consistency, risk, cost and fit with the rest of your portfolio, not only on its recent return."
  ],
  /** First button in the document (hero and after the note). */
  button: "Ask how your funds score",
  /** Second button in the document (after "Why we use all 12 together"). */
  buttonSecondary: "Talk to us about your funds",
  parameters: {
    id: "parameters",
    title: "The 12 parameters we check",
    head: [
    "#",
    "Parameter",
    "The question it answers"
  ],
    rows: [
    [
      "1",
      "Portfolio matches its SEBI category and stated mandate",
      "Is the fund what its label says it is?"
    ],
    [
      "2",
      "Upside and downside capture",
      "Does it gain more in rising markets than it loses in falling ones?"
    ],
    [
      "3",
      "3-year and 5-year rolling returns against the benchmark",
      "How often did it beat its index, not just once but repeatedly?"
    ],
    [
      "4",
      "Quartile consistency against peers over 5 years",
      "How regularly did it rank in the better half of its category?"
    ],
    [
      "5",
      "Sharpe ratio",
      "How much return did it earn for the total risk taken?"
    ],
    [
      "6",
      "Sortino ratio",
      "How much return did it earn for the downside risk taken?"
    ],
    [
      "7",
      "Alpha against the benchmark",
      "Did the manager add anything beyond market movement?"
    ],
    [
      "8",
      "Standard deviation",
      "How widely do its returns swing?"
    ],
    [
      "9",
      "Beta",
      "How sharply does it react when the market moves?"
    ],
    [
      "10",
      "Treynor ratio",
      "How much return did it earn for the market risk taken?"
    ],
    [
      "11",
      "Expense ratio",
      "How much of your return goes in costs each year?"
    ],
    [
      "12",
      "R-squared with the benchmark",
      "Is it truly active, or an index fund at an active fund’s price?"
    ]
  ],
  },
  beyond: {
    id: "beyond",
    title: "A check beyond the scheme itself",
    items: [
    "Portfolio overlap. We do not give this extra weight, because funds that overlap today may not overlap six months from now. Fund managers may take different positions, and if one then performs well, that should be taken into account. Overlap is temporary, not permanent, so we check it along with the other parameters."
  ],
    icons: ["layers"] as IconName[],
  },
  after: {
    id: "after",
    title: "What happens after the screen",
    steps: [
    "We match the shortlisted schemes to your risk profile and goal.",
    "We explain why each scheme is there and what would make us change our mind.",
    "You invest by SIP, lump sum or a staged plan.",
    "We re-run the screen half yearly and tell you if a scheme no longer passes."
  ],
  },
  note: {
    lead: "What the screen cannot do.",
    text: "It cannot predict returns. It removes weak candidates and forces a consistent, written reason for each choice.",
  },
  explained: {
    id: "explained",
    title: "The 12 parameters explained",
    intro: [
    "Most investors are shown one number: last year’s return. Here is what we look at instead, what each parameter tells us, and where each one can mislead.",
    "Where a sum helps, we use one imaginary fund. It returned 14% a year when its benchmark returned 12% and a risk-free investment paid 6.5%. These figures are for illustration only and do not describe any real scheme."
  ],
    items: [
    {
      "n": 1,
      "title": "Portfolio match with SEBI category and mandate",
      "parts": [
        [
          "What it tells you",
          "whether the fund is what its label says. SEBI sets rules for each category. A large cap fund must hold at least 80% in the 100 largest companies, and a small cap fund at least 65% in companies ranked 251st and below."
        ],
        [
          "How we read it",
          "we compare the actual portfolio with the category rule and the fund’s own stated approach. A flexi cap fund that has quietly become a large cap fund may be a good fund, but it is not doing the job you hired it for."
        ],
        [
          "Where it can mislead",
          "a fund can follow every rule and still be mediocre. This check decides whether a fund enters the race, not whether it wins."
        ]
      ]
    },
    {
      "n": 2,
      "title": "Upside and downside capture",
      "parts": [
        [
          "What it tells you",
          "how much of the market’s rise a fund caught, and how much of its fall it suffered."
        ],
        [
          "How we read it",
          "we divide upside capture by downside capture. A fund with 95% upside and 80% downside scores 1.19, so it kept more of the good than the bad. A fund with 110% upside and 120% downside scores 0.92. It looks exciting in a rally and gives back more in a fall."
        ],
        [
          "Why it matters",
          "losses are harder to recover than they look. A 50% fall needs a 100% gain to get back to where you started."
        ],
        [
          "Where it can mislead",
          "a cautious fund and an aggressive fund can have the same ratio. We also look at the two numbers separately, to match the fund to your temperament."
        ]
      ]
    },
    {
      "n": 3,
      "title": "Rolling returns against the benchmark",
      "parts": [
        [
          "What it tells you",
          "how often the fund beat its index, across many starting dates."
        ],
        [
          "How we read it",
          "ten years of data contains 85 different three-year periods if you start a new one each month. We look at how many of those the fund won, then repeat the exercise for five-year periods. A fund that wins often is more convincing than one that won once by a wide margin."
        ],
        [
          "Where it can mislead",
          "the record may belong to a manager who has since left. A history is only as useful as its link to the people running the fund today."
        ]
      ]
    },
    {
      "n": 4,
      "title": "Quartile consistency against peers",
      "parts": [
        [
          "What it tells you",
          "how regularly the fund ranked in the top half of its category over 60 months."
        ],
        [
          "How we read it",
          "we read this beside parameter 3, because they answer different questions. A fund can beat its index while most of its rivals do even better. A fund can also lead a weak category and still lose to the index. We want funds that do well on both."
        ],
        [
          "Where it can mislead",
          "a category can contain very different styles, so a value fund may rank low simply because growth stocks are in favour."
        ]
      ]
    },
    {
      "n": 5,
      "title": "Sharpe ratio",
      "parts": [
        [
          "What it tells you",
          "how much extra return the fund earned for each unit of total risk."
        ],
        [
          "How we read it",
          "our example fund earned 7.5% above the risk-free rate, with a standard deviation of 15%. Its Sharpe ratio is 7.5 ÷ 15 = 0.50. We compare the figure only with funds in the same category."
        ],
        [
          "Where it can mislead",
          "it treats a sharp rise as risk, just like a sharp fall. That is why we never use it without the next parameter."
        ]
      ]
    },
    {
      "n": 6,
      "title": "Sortino ratio",
      "parts": [
        [
          "What it tells you",
          "how much extra return the fund earned for each unit of harmful risk, counting only the falls."
        ],
        [
          "How we read it",
          "if our example fund’s downside deviation is 10%, its Sortino ratio is 7.5 ÷ 10 = 0.75. Investors do not lose sleep over sudden gains, so this is often closer to how risk feels."
        ],
        [
          "Where it can mislead",
          "in a long rising market there are few falls to measure, and almost every fund looks good."
        ]
      ]
    },
    {
      "n": 7,
      "title": "Alpha",
      "parts": [
        [
          "What it tells you",
          "what the manager added beyond the return the fund’s market risk would explain."
        ],
        [
          "How we read it",
          "suppose our example fund has a beta of 0.9. For that level of market risk, the expected return was 11.45%. It earned 14%, so its alpha is 2.55%. We also check whether alpha is growing or fading over time."
        ],
        [
          "Where it can mislead",
          "alpha is only as honest as the benchmark. A fund measured against an easy index will look skilful."
        ]
      ]
    },
    {
      "n": 8,
      "title": "Standard deviation",
      "parts": [
        [
          "What it tells you",
          "how widely the fund’s returns swing around their average."
        ],
        [
          "How we read it",
          "with an average return of 14% and a standard deviation of 15%, roughly two years in three would fall between a loss of 1% and a gain of 29%. If that range would make you sell in a bad year, the fund is wrong for you, however strong its record."
        ],
        [
          "Where it can mislead",
          "markets produce extreme years more often than the formula suggests."
        ]
      ]
    },
    {
      "n": 9,
      "title": "Beta",
      "parts": [
        [
          "What it tells you",
          "how strongly the fund reacts when its benchmark moves."
        ],
        [
          "How we read it",
          "a beta of 0.9 suggests that the fund moves about 9% when the index moves 10%. Below 1 is calmer than the market, and above 1 is more aggressive. Neither is better. It depends on the job the fund has in your portfolio."
        ],
        [
          "Where it can mislead",
          "a low beta does not mean low risk. It may mean only that the fund’s risks come from somewhere other than the index."
        ]
      ]
    },
    {
      "n": 10,
      "title": "Treynor ratio",
      "parts": [
        [
          "What it tells you",
          "how much extra return the fund earned for each unit of market risk."
        ],
        [
          "How we read it",
          "for our example fund, it is 7.5 ÷ 0.9 = 8.3. It is most useful for comparing well-diversified funds, where market risk is the main risk left."
        ],
        [
          "Where it can mislead",
          "it ignores risks specific to a concentrated portfolio. The Sharpe ratio picks those up, so we read the two together."
        ]
      ]
    },
    {
      "n": 11,
      "title": "Expense ratio",
      "parts": [
        [
          "What it tells you",
          "the share of your money that goes in costs every year, in good years and bad."
        ],
        [
          "How we read it",
          "small differences compound. Suppose ₹10 lakh is invested for 15 years and earns 12% a year before costs. At a cost of 1% a year it becomes about ₹47.8 lakh. At 2% it becomes about ₹41.8 lakh. One percentage point costs roughly ₹6 lakh. (An assumed rate, not a forecast.)"
        ],
        [
          "Where it can mislead",
          "the cheapest fund is not always the best one. The question is whether you receive something of value for the extra cost."
        ]
      ]
    },
    {
      "n": 12,
      "title": "R-squared",
      "parts": [
        [
          "What it tells you",
          "how much of the fund’s movement is explained by its benchmark."
        ],
        [
          "How we read it",
          "an R-squared of 0.85 means the index explains 85% of the movement, and the rest comes from the manager’s choices. When an active fund gets very close to 1, you may be paying an active fee for something that behaves like an index fund. We flag such funds even when their other numbers look respectable."
        ],
        [
          "Where it can mislead",
          "for an index fund, a figure close to 1 is exactly what you want."
        ]
      ]
    }
  ] as ParamExplained[],
  },
  why: {
    id: "why-all-12",
    title: "Why we use all 12 together",
    paras: [
    "Each parameter has a blind spot, and another covers it. Sortino corrects Sharpe. Peer ranking corrects benchmark comparison. R-squared exposes a fund that looks steady only because it copies the index. A fund that does well on one number may be lucky. A fund that does well across all of them has given us far better reasons to consider it, although no screen can promise future returns."
  ],
  },
  faqs: [
    {
      "q": "How do I choose a good mutual fund in India?",
      "a": "Start with your goal and time horizon, pick the right category, and only then compare schemes. Within a category, look at rolling returns, performance against the benchmark, behaviour in falling markets, risk-adjusted return and expense ratio. Finally, check overlap with funds you already own. Aslot Wealth uses a 12-parameter screen to apply these checks the same way every time."
    },
    {
      "q": "What are the 12 parameters Aslot Wealth uses to screen mutual funds?",
      "a": "The 12 parameters are: match with the SEBI category and mandate, upside and downside capture, 3-year and 5-year rolling returns against the benchmark, quartile consistency against peers, Sharpe ratio, Sortino ratio, alpha, standard deviation, beta, Treynor ratio, expense ratio, and R-squared with the benchmark. Two further checks cover overlap with your existing funds and ongoing NAV tracking."
    },
    {
      "q": "What are upside and downside capture ratios?",
      "a": "Upside capture shows how much of a rising market a fund gained, and downside capture shows how much of a falling market it lost. A fund with 95% upside capture and 80% downside capture gained slightly less than the index in good periods but lost much less in bad ones. We look at the two together, because either number alone can mislead."
    },
    {
      "q": "What is a closet index fund?",
      "a": "A closet index fund charges an active fund’s fee while holding a portfolio that moves almost exactly like its index. R-squared helps to spot one: a value very close to 1 means the index explains nearly all of the fund’s movement. If that is what you want, an index fund usually does it at a lower cost."
    },
    {
      "q": "Why not simply pick the fund with the highest past return?",
      "a": "Because a high recent return often reflects a sector or style that happened to be in favour. Point-to-point returns also depend heavily on the start and end dates chosen. Rolling returns, which measure many overlapping periods, give a fairer view of consistency. Past performance may or may not be sustained in future."
    },
    {
      "q": "What are rolling returns?",
      "a": "Rolling returns measure a fund’s return over every possible period of a given length, such as every three-year window in the last ten years. This shows how often the fund did well, not just whether it did well between two dates."
    },
    {
      "q": "How many mutual funds should I own?",
      "a": "Many investors need fewer funds than they hold. Beyond a handful, additional equity funds often buy the same large companies again. The useful question is whether each fund does a job that no other fund in the portfolio does."
    },
    {
      "q": "What is the difference between a direct plan and a regular plan?",
      "a": "Both invest in the same portfolio, but a regular plan has a higher expense ratio because it includes the cost of distribution and service. Investments through Aslot Wealth can be done in both types of plan; regular as well as direct. The regular plan is for valuing the selection, reviews and service."
    },
    {
      "q": "Should I invest through SIP or lump sum?",
      "a": "A SIP suits regular income, and spreads your purchase price over time. A lump sum puts all the money to work at once, which helps in a rising market and hurts in a falling one. Investing regularly, and adding more when valuations are lower, can improve your long-term result. If you receive a large amount, such as sale proceeds or a bonus, a staged plan over several months is a middle path. A structured way of investing through lumpsum + STP is underrated."
    },
    {
      "q": "How are mutual fund gains taxed in 2026-27?",
      "a": "For equity-oriented funds, gains on units held over 12 months are taxed at 12.5% above ₹1.25 lakh a year, and gains on units held for 12 months or less are taxed at 20%. For debt funds bought on or after 1 April 2023, gains are taxed at your slab rate however long you hold them. Surcharge and cess are extra."
    },
    {
      "q": "When should I exit a mutual fund?",
      "a": "Exit when the reason for owning the fund has gone, not because of one poor quarter. Good reasons include the goal falling due, a change in the fund’s strategy or manager, sustained weakness against its benchmark and peers, or a change in your own situation. Check exit load and tax first."
    }
  ],
};

/** Service 3 page, word for word from the document. */
export const TAX_AND_SUCCESSION = {
  slug: "tax-and-succession",
  name: "Investment, tax and succession together",
  path: "/services/tax-and-succession",
  pageTitle: "Tax-Efficient Investing and Succession Planning | Aslot Wealth",
  metaDescription: "Investment and tax decided together, and succession planned early, for families and business owners.",
  headline: "Grow it, keep it and pass it on.",
  intro: [
    "An investment decision is also a tax decision. The product you choose, the name you hold it in and the date you sell it all change what you finally keep. Living abroad or investing overseas? See our NRI and overseas investing page.",
    "We bring these decisions to one table. Aslot Wealth handles the investments. Tax advice is provided by an associated chartered accountancy practice, under a separate engagement and for a separate fee."
  ],
  button: "Bring your questions",
  together: {
    "id": "together",
    "title": "Investment and tax, decided together",
    "head": [
      "Stage",
      "Investment question",
      "Tax question"
    ],
    "rows": [
      [
        "Before you invest",
        "Does this suit the goal and the risk you can take?",
        "Whose name should it be in, and how will the return be taxed?"
      ],
      [
        "While you hold",
        "Is it still doing its job?",
        "Is advance tax due? Are there losses to set off?"
      ],
      [
        "When you exit",
        "Do you need the money, or a better home for it?",
        "Is the holding period complete? Can the sale be spread across tax years?"
      ],
      [
        "When you pass it on",
        "Can your family manage what they receive?",
        "Do the nominations match the Will? What will the heir pay on sale?"
      ]
    ]
  },
  succession: {
    "id": "succession",
    "title": "Succession planning",
    "paras": [
      "We help you list what you own, check how each asset is held and line up nominations with your Will, so that your family is not left searching."
    ]
  },
  who: {
    id: "who-this-is-for",
    title: "Who this is for",
    items: [
      "Business owners whose personal and business money overlap",
      "Families with assets spread across several names",
      "Anyone expecting a large one-time inflow, such as a property or business sale",
      "Parents who want a clear handover to the next generation"
    ],
    icons: ["briefcase", "users", "wallet", "home"] as IconName[],
  },
  faqGroups: [
    {
      "title": "A. Investment and tax",
      "faqs": [
        {
          "q": "How are investment planning and tax planning connected?",
          "a": "Two investments with the same return can leave you with different amounts, because interest, short-term gains and long-term gains are taxed differently. We compare options on what remains after tax. Tax should shape a good investment decision, not justify a poor one."
        },
        {
          "q": "How can I legally reduce tax on my investments?",
          "a": "Common methods are holding equity investments beyond 12 months, using the ₹1.25 lakh yearly exemption on long-term equity gains, setting off capital losses and filing on time so that unused losses carry forward. Holding an asset in a family member’s name can help in some cases, but clubbing rules may tax the income back to the giver. The right answer depends on your full tax position."
        },
        {
          "q": "What is tax-loss harvesting?",
          "a": "It means selling an investment at a loss and setting that loss off against taxable gains. A long-term loss can be set off only against long-term gains. A short-term loss can be set off against either. Do it only if the sale also makes investment sense after costs."
        }
      ]
    },
    {
      "title": "B. Succession",
      "faqs": [
        {
          "q": "Does a nominee become the owner of my mutual funds or shares?",
          "a": "No. A nominee receives the asset and holds it for the legal heirs. In Shakti Yezdani v. Jayanand Jayant Salgaonkar (December 2023), the Supreme Court held that nomination for shares and securities does not override succession law."
        },
        {
          "q": "Do I need a Will if I have added nominees?",
          "a": "In most cases, yes. A nomination makes transfer faster but does not decide ownership. Your Will does, and the two should name the same people wherever possible."
        },
        {
          "q": "Does India have inheritance tax?",
          "a": "India does not currently levy inheritance or estate tax. Tax can arise when the heir earns income from the asset or sells it, and the original owner’s cost and holding period generally carry over. Assets held abroad may be taxed in that country."
        }
      ]
    }
  ],
};

/** All Service 3 FAQs in page order (for the FAQPage schema). */
export const TAX_AND_SUCCESSION_FAQS = TAX_AND_SUCCESSION.faqGroups.flatMap((g) => g.faqs);

/** Service 4 page, word for word from the document. */
export const NRI_AND_OVERSEAS = {
  slug: "nri-and-overseas-investing",
  name: "NRI and overseas investing",
  path: "/services/nri-and-overseas-investing",
  pageTitle: "NRI Investing, Overseas Investment and EB-5 | Aslot Wealth",
  metaDescription: "Help for NRIs and foreign investors investing in India, and for Indians investing abroad, including ODI and EB-5. We reply within 2 hours during our working day.",
  headline: "Money across borders, with someone who answers.",
  intro: [
    "Whether you live abroad and invest in India, or live in India and invest abroad, two sets of questions arrive together: where to invest, and what the foreign exchange and tax rules allow. Aslot Wealth handles mutual fund investments in India. Tax and FEMA work is done by an associated chartered accountancy practice, under a separate engagement and for a separate fee."
  ],
  replyTime: {
    "lead": "Our reply time:",
    "text": "We reply within 2 hours during our working day."
  },
  button: "Talk to our NRI Wealth Desk",
  nriDesk: {
    id: "nri-wealth-desk",
    title: "NRI Wealth Desk: for Indians and investors living abroad",
    items: [
      "Mutual fund investing in India after NRI KYC, through NRE or NRO accounts",
      "A review of investments and folios you opened before you moved abroad",
      "Capital gains, tax deducted at source and tax treaty (DTAA) relief",
      "Sending money back overseas, with the required certificates",
      "Planning your return to India"
    ],
    icons: ["wallet", "layers", "receipt", "send", "plane"] as IconName[],
  },
  abroad: {
    id: "investing-outside-india",
    title: "Investing outside India: for residents",
    items: [
      "Sending money under the Liberalised Remittance Scheme (LRS)",
      "Overseas portfolio investment, such as listed foreign shares and funds",
      "Overseas direct investment (ODI), such as a stake in an unlisted foreign company",
      "Reporting foreign assets and income in your Indian tax return"
    ],
    icons: ["send", "globe", "building", "doc"] as IconName[],
  },
  eb5: {
    id: "eb-5",
    title: "EB-5: US residency through investment",
    paras: [
      "EB-5 is a US programme under which an investor, spouse and unmarried children under 21 can apply for green cards by investing in a US business that creates at least 10 full-time jobs. For Indian families, moving the money lawfully and proving where it came from need as much care as choosing the project."
    ],
    items: [
      "Planning remittances from India under LRS, including family members’ limits",
      "Preparing funds flow and source of funds documentation, as a paid engagement with our associated chartered accountancy practice",
      "Working out the Indian tax position, including tax collected at source",
      "Coordinating with your US immigration attorney, who files the petition"
    ],
    icons: ["users", "doc", "percent", "scale"] as IconName[],
  },
  foreign: {
    "id": "foreign-organisations",
    "title": "Foreign organisations investing in India",
    "paras": [
      "We help you understand the route that applies, such as foreign direct investment or registration as a foreign portfolio investor, and the FEMA and tax compliance that follows."
    ]
  },
  who: {
    id: "who-this-is-for",
    title: "Who this is for",
    items: [
      "NRIs, OCIs and foreign nationals investing in India",
      "Residents investing or setting up a business overseas",
      "Families considering US residency through EB-5",
      "Foreign organisations entering India"
    ],
    icons: ["globe", "briefcase", "users", "building"] as IconName[],
  },
  faqGroups: [
    {
      "title": "A. NRIs and foreign investors",
      "faqs": [
        {
          "q": "I have moved abroad. Can I keep my Indian mutual funds?",
          "a": "Generally yes, but tell your bank and fund houses about your new status, update your KYC to non-resident and move to NRE or NRO accounts. Residential status is defined differently under FEMA and income-tax law, so check both."
        },
        {
          "q": "Can NRIs in the US or Canada invest in Indian mutual funds?",
          "a": "Yes, but not with every fund house. Because of US and Canadian reporting rules, some do not accept these investors and others set extra conditions. Tax in your country of residence also needs checking before you invest."
        },
        {
          "q": "Can a foreign national with no Indian origin invest in India?",
          "a": "Yes, in many cases. Since June 2026, an individual living outside India can buy listed Indian shares under the portfolio route, holding less than 10% of any one company, within an overall limit for all such individuals. Extra restrictions apply to investors linked to countries that share a land border with India. Eligibility for mutual funds depends on your status and the fund house."
        },
        {
          "q": "How are NRIs taxed on Indian mutual funds?",
          "a": "For equity funds, gains on units held over 12 months are taxed at 12.5% above ₹1.25 lakh, and shorter-term gains at 20%, plus surcharge and cess. Tax is deducted at source when you redeem. A tax treaty with your country may help avoid double taxation."
        },
        {
          "q": "Can I take my money back out of India?",
          "a": "Balances in an NRE account can be sent abroad freely. From an NRO account, you can send up to USD 1 million in a financial year after paying tax, usually with Form 145 and a chartered accountant’s certificate in Form 146."
        }
      ]
    },
    {
      "title": "B. Investing overseas from India",
      "faqs": [
        {
          "q": "How much can a resident individual invest outside India?",
          "a": "Up to USD 250,000 per person per financial year under LRS. This limit also covers other remittances such as travel, education and gifts."
        },
        {
          "q": "What is the difference between portfolio and direct investment overseas?",
          "a": "Buying a small holding in a listed foreign company is usually portfolio investment. Buying shares in an unlisted foreign company, or taking 10% or more or control of a listed one, is usually direct investment (ODI), which has its own conditions and reporting. Exceptions apply, for example to some employee share plans."
        },
        {
          "q": "Can I set up my own company abroad?",
          "a": "A resident individual can, within the LRS limit, if the company runs a genuine operating business outside financial services. Restrictions apply to subsidiaries under a company you control. Get the structure checked before you send money."
        },
        {
          "q": "Is tax collected when I send money abroad to invest?",
          "a": "Yes. Tax collected at source (TCS) is 20% on investment remittances above ₹10 lakh in a financial year. It is not an extra tax: you can claim credit for it against your tax liability."
        },
        {
          "q": "Do I have to report foreign investments in India?",
          "a": "Yes. A resident and ordinarily resident taxpayer must disclose foreign assets and income in the tax return. Missing this can bring heavy penalties, even where the amount is small."
        }
      ]
    },
    {
      "title": "C. EB-5",
      "faqs": [
        {
          "q": "What is the minimum EB-5 investment?",
          "a": "For petitions filed up to 31 December 2026, it is USD 800,000 in a targeted employment area or infrastructure project and USD 1,050,000 elsewhere. By law both amounts are adjusted for inflation from 1 January 2027. Confirm the revised figures with your US immigration attorney before you invest. Fees and expenses are extra."
        },
        {
          "q": "How can an Indian family fund an EB-5 investment?",
          "a": "Each resident can send up to USD 250,000 a financial year under LRS, so the investment usually needs more than one year, family members’ gifts, or both. Every contributor’s source of funds must be documented, and 20% tax is collected at source on each person’s investment remittances above ₹10 lakh a year. Get FEMA and tax advice before the first transfer."
        },
        {
          "q": "Is there a waiting list for Indians?",
          "a": "In the unreserved category, yes, for applicants born in India. The reserved categories for rural, high-unemployment and infrastructure projects show no backlog in the January 2027 US visa bulletin. This can change in any month, and processing still takes time."
        },
        {
          "q": "Is the EB-5 programme permanent?",
          "a": "Not the regional centre route, which most investors use. It is authorised until 30 September 2027. Petitions filed after 30 September 2026 do not have the legal protection given to earlier ones if the route lapses."
        },
        {
          "q": "Are my money and green card guaranteed?",
          "a": "No. EB-5 requires your capital to be at risk. You can lose money, and the petition can be refused."
        }
      ]
    }
  ],
};

/** All Service 4 FAQs in page order (for the FAQPage schema). */
export const NRI_AND_OVERSEAS_FAQS = NRI_AND_OVERSEAS.faqGroups.flatMap((g) => g.faqs);
