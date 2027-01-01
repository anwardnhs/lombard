// Centralized Data Architecture for Broad Street Financial Group Plc

export interface Metric {
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  subValue?: string;
  description?: string;
}

export const holdCoMetrics: Metric[] = [
  { label: "Group Assets", value: "₦36.5T", decimals: 1, subValue: "", description: "Consolidated asset base across operating jurisdictions" },
  { label: "Market Capitalization", value: "₦6.5T", decimals: 2, subValue: "", description: "Combined market capitalization of NGX ordinary shares and LSE GDRs" },
  { label: "Return on Average Equity", value: "19.8%", subValue: "", description: "Disciplined capital deployment driving sustainable returns" },
  { label: "Capital Adequacy Ratio", value: "21.8%", subValue: "", description: "Substantial capital buffer above regulatory requirements" },
  { label: "Cost-to-Income Ratio", value: "42.1%", subValue: "", description: "Operational discipline across banking and non-banking units" },
  { label: "Operating Businesses", value: 4, prefix: "", suffix: "", decimals: 0, subValue: "", description: "Banking, capital markets, asset management and insurance" },
];

export const founders = [

  {
    name: "Obi Nnamani, CFA",
    position: "Non-Executive Director & Capital Markets Pioneer",
    age: 59,
    education: "MA Economics (Oxford), CFA Charterholder",
    quote: "Capital markets are the heartbeat of sovereign prosperity. We gave African enterprises global market access.",
    contribution: "Engineered the acquisition of Nnamani Capital in 2002, building Broad Street's debt capital markets and investment banking franchise.",
    career: [
      "1989–1996: Executive Director, Goldman Sachs London (M&A)",
      "1996–2001: Founder & CEO, Nnamani Capital",
      "2002–2016: CEO, Broad Street Capital Markets",
    ],
  },
  {
    name: "Otunba Folarin Bakare, CON",
    position: "Chairman, Broad Street Bank Plc",
    age: 63,
    education: "BSc Industrial Engineering (UNILAG)",
    quote: "Operational scale without risk discipline is fragile. We built institutional distribution with rock-solid controls.",
    contribution: "Architect of the Group's branch and technology footprint during the core expansion era from 1997 to 2020.",
    career: [
      "1991–1996: Operations Director, Unilever West Africa",
      "1997–2010: Chief Operating Officer, Broad Street Banking Group",
      "2010–2020: CEO, Broad Street Bank Plc",
    ],
  },
  {
    name: "Abdullahi Kurfi, OON",
    position: "Non-Executive Director & Risk Committee Chair",
    age: 62,
    education: "First Class Actuarial Science (LSE), MSc Financial Engineering (MIT)",
    quote: "Risk management is not about avoiding risk; it is about pricing and stewarding risk with absolute precision.",
    contribution: "Designed the Broad Street Enterprise Risk Framework (BSERF), protecting group solvency during global financial crises.",
    career: [
      "1990–1993: Senior Risk Analyst, Swiss Re Zurich",
      "1994–2015: Group Chief Risk Officer, Broad Street Financial Group",
      "2015–Present: Chair, Board Risk & Capital Committee",
    ],
  },
];

export const subsidiaries = [
  {
    id: "banking",
    name: "Broad Street Bank Plc",
    pillar: "Commercial & Corporate Banking",
    ceo: "Mrs. Kemi Adeleke",
    stats: "535 branches · 48,000+ agency outlets · 10.2M customers",
    description: "Provides commercial and corporate banking services, including lending, transaction banking, trade finance and treasury solutions. The bank serves businesses, public-sector institutions and private clients from a network across Nigeria and selected African markets.",
    accent: "from-[#7B0828] to-[#522B47]",
  },
  {
    id: "capital",
    name: "Broad Street Capital Markets",
    pillar: "Investment Banking & Securities",
    ceo: "Mr. Tunde Balogun",
    stats: "#1 NGX Brokerage · $4.8B advisory mandates closed",
    description: "Advises corporate, sovereign and institutional clients on mergers and acquisitions, debt and equity capital markets, and strategic transactions. The business combines execution capability with sector and capital-markets expertise.",
    accent: "from-amber-600 to-yellow-800",
  },
  {
    id: "asset",
    name: "Broad Street Asset Management",
    pillar: "Wealth & Pension Management",
    ceo: "Mrs. Zainab Tijani, CFA",
    stats: "₦340B+ AUM · Licensed PFA",
    description: "Manages institutional and private capital through listed and alternative investment strategies. Services include pension fund administration, discretionary portfolio management and access to infrastructure and private-market opportunities.",
    accent: "from-[#4a4038] to-[#0F0E0E]",
  },
  {
    id: "insurance",
    name: "Broad Street Insurance Group",
    pillar: "General & Life Assurance",
    ceo: "Mr. Ikenna Okere (General) & Mrs. Nifemi Ademola (Life)",
    stats: "A+ Rated Underwriter · Marine, Corporate & Life",
    description: "Provides general, life and specialty insurance products for individuals, businesses and institutions. Core services include risk protection, employee benefits, commercial assets, marine and corporate liability.",
    accent: "from-[#7B0828] to-[#2e121b]",
  },
];

export const timeline = [
  { year: "1954", title: "Our beginnings", desc: "Established in Lagos as Broad Street Bank of West Africa, beginning a long-term commitment to Nigerian and African financial services." },
  { year: "1994", title: "Management buyout", desc: "Folarin Bakare and Abdullahi Kurfi lead a management buyout, creating a new phase of independent ownership and growth." },
  { year: "2002", title: "Investment banking merger", desc: "The merger with Nnamani Capital brings capital markets expertise into the Group and establishes Broad Street Capital Markets." },
  { year: "2007", title: "Listing on the Nigerian Exchange", desc: "Broad Street becomes a publicly listed company through an initial public offering on the Nigerian Exchange." },
  { year: "2008", title: "Recapitalisation", desc: "Danhassan & Co. participates in Broad Street’s recapitalisation as an institutional investor, providing long-term capital." },
  { year: "2009", title: "Shareholder relationship", desc: "A share-for-share transaction establishes Danhassan & Co. as a significant long-term shareholder with board representation. Broad Street remains an independently governed company." },
  { year: "2011", title: "Financial Group Restructuring", desc: "Adopts non-operating financial holding structure (Broad Street Financial Group Plc) to segregate banking from non-banking risk." },
  { year: "2018", title: "London listing", desc: "A secondary GDR listing on the London Stock Exchange provides an additional international market for the Group's shares." },
  { year: "2024", title: "70th Anniversary", desc: "Broad Street marks 70 years since its founding in Lagos in 1954." },
  { year: "2025", title: "Record Financial Performance", desc: "Group assets reach ₦36.5T ($25.2B), with net income of ₦360B across 14 operating markets." },
];