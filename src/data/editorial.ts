import kenya from "@/assets/curated/kenya.webp";
import infrastructure from "@/assets/curated/infra.webp";
import solar from "@/assets/curated/solarr.webp";
import featuredImg from "@/assets/curated/hq11.webp";
import marketImg from "@/assets/curated/trade.webp";
import esgImg from "@/assets/curated/windmill.webp";
import techImg from "@/assets/curated/cto.webp";
import dealImg from "@/assets/curated/deal.webp";
import chideImg from "@/assets/curated/chide.webp";

export const businesses = [
  {
    id: "banking",
    name: "Lombard Bank",
    sector: "Commercial & corporate banking",
    website: "https://lombardbank.com",
    description:
      "Delivering retail, commercial, and corporate banking solutions that connect individuals and businesses across key African markets.",
  },
  {
    id: "capital",
    name: "Lombard Capital",
    sector: "Investment banking & capital markets",
    website: "https://www.lombardcapital.com",
    description:
      "Structuring capital markets transactions, corporate finance, and strategic advisory for governments, enterprises, and institutional investors.",
  },
  {
    id: "asset",
    name: "Lombard Asset Management",
    sector: "Asset & wealth management",
    website: "https://www.lombardam.com",
    description:
      "Preserving and growing long-term capital through tailored portfolio management and wealth advisory across public and private markets.",
  },
  {
    id: "insurance",
    name: "Lombard Insurance",
    sector: "Insurance & risk management",
    website: "https://lombardinsurance.com",
    description:
      "Protecting livelihoods and enterprise value with tailored life assurance, general insurance, and institutional risk consulting.",
  },
];

export const stories = [
  {
    id: "nairobi",
    category: "Group news",
    date: "8 February 2026",
    title: "Lombard Bank opens regional hub in Nairobi",
    summary:
      "The new East African headquarters anchors retail and commercial banking operations across Kenya, Uganda, and Rwanda.",
    image: kenya,
  },
  {
    id: "infrastructure",
    category: "Capital markets",
    date: "5 February 2026",
    title: "Lombard Capital arranges $585 million infrastructure bond",
    summary:
      "Acting as lead arranger, Lombard Capital closed a $585 million sovereign issuance to fund strategic transport and power projects.",
    image: infrastructure,
  },
  {
    id: "energy",
    category: "Sustainability",
    date: "28 January 2026",
    title: "Group launches $200 million renewable energy facility",
    summary:
      "The dedicated financing facility will accelerate utility-scale solar and wind deployment across high-growth African markets.",
    image: solar,
  },
];

const featuredStories = [
  {
    id: 1,
    type: "Hero",
    category: "Press releases",
    date: "28 January 2026",
    title: "Lombard HoldCo reports record FY2025 revenue of ₦1.98 trillion",
    excerpt:
      "Strong full-year earnings highlight the resilience of the Group's diversified model and disciplined execution across core markets.",
    image: featuredImg,
    readTime: "5 min read",
  },
  {
    id: 2,
    type: "Sub",
    category: "Market insights",
    date: "28 October 2025",
    title: "Navigating volatility: Outlook for African markets amid global shifts",
    excerpt:
      "Our research desk examines currency dynamics, fixed-income opportunities, and capital flows shaping the continent's macro landscape.",
    image: marketImg,
    readTime: "6 min read",
  },
  {
    id: 3,
    type: "Sub",
    category: "ESG & impact",
    date: "25 October 2025",
    title: "Financing Africa's transition through sustainable capital",
    excerpt:
      "How Lombard integrates environmental and social governance across lending, underwriting, and infrastructure advisory.",
    image: esgImg,
    readTime: "4 min read",
  },
];

const allNews = [
  {
    id: 102,
    category: "Corporate updates",
    date: "12 October 2025",
    title: "Lombard appoints Chief Technology Officer to accelerate digital scale",
    excerpt:
      "The new appointment strengthens enterprise architecture, cybersecurity, and digital client delivery across all four subsidiaries.",
    image: techImg,
    readTime: "4 min read",
  },
  {
    id: 103,
    category: "Press releases",
    date: "5 October 2025",
    title: "Lombard Capital leads ₦150 billion bond issuance for Lagos State",
    excerpt:
      "The oversubscribed issuance mobilizes long-term domestic capital for urban transit and critical state infrastructure.",
    image: dealImg,
    readTime: "3 min read",
  },
  {
    id: 105,
    category: "Press releases",
    date: "15 September 2025",
    title: "Lombard HoldCo declares interim dividend of ₦2.50 per share",
    excerpt:
      "The payout reflects strong capital adequacy, healthy liquidity, and sustained shareholder returns across the Group.",
    image: chideImg,
    readTime: "2 min read",
  },
];

export const newsroomStories = [...stories, ...featuredStories, ...allNews].map(
  (item) => ({
    id: String(item.id),
    category: item.category.toLowerCase().startsWith("press release")
      ? "Press releases"
      : item.category,
    date: item.date,
    title: item.title,
    summary:
      "summary" in item
        ? item.summary
        : "excerpt" in item
          ? item.excerpt
          : "Perspectives and updates from across the Lombard Group.",
    image: item.image,
  }),
);
