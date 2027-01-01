import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import {
  BroadStreetCtaLinks,
  BroadStreetFooter,
  BroadStreetHeader,
} from "@/components/BroadStreetShell";
import { newsroomStories } from "@/data/editorial";

type Story = (typeof newsroomStories)[number];

/* Plain alt text per story, matched to the existing story images. */
const altText: Record<string, string> = {
  nairobi: "Nairobi city skyline in Kenya",
  infrastructure: "Transport infrastructure under construction",
  energy: "Solar panels under a wide sky",
  "1": "Broad Street head office towers in Lagos",
  "2": "City trading screens and market activity",
  "3": "Wind turbines on open land",
  "102": "Technology leader at work with a laptop",
  "103": "Business agreement being signed",
  "105": "Group Chief Executive portrait",
};

const mediaEmail = "media@broadstreetfinancial.com";
const featured = newsroomStories[0];

function StoryMeta({ story, light = false }: { story: Story; light?: boolean }) {
  return (
    <p className={light ? "bs-nr-meta bs-nr-meta-light" : "bs-nr-meta"}>
      <span>{story.date}</span>
      <small>{story.category}</small>
    </p>
  );
}

function StoryCard({
  story,
  onRead,
}: {
  story: Story;
  onRead: (story: Story) => void;
}) {
  return (
    <article className="bs-nr-card">
      <figure>
        <img src={story.image} alt={altText[story.id] ?? ""} loading="lazy" />
      </figure>
      <StoryMeta story={story} />
      <h3>{story.title}</h3>
      <p className="bs-nr-summary">{story.summary}</p>
      <button
        type="button"
        className="bs-read-bio"
        onClick={() => onRead(story)}
        aria-haspopup="dialog"
        aria-label={`Read story: ${story.title}`}
      >
        Read story
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </article>
  );
}

function StoryDialog({
  story,
  onClose,
}: {
  story: Story;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="bs-bio-backdrop" onClick={onClose}>
      <div
        className="bs-nr-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={story.title}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="bs-bio-close bs-nr-dialog-close"
          onClick={onClose}
          aria-label="Close story"
        >
          <X size={20} aria-hidden="true" />
        </button>
        <img
          className="bs-nr-dialog-image"
          src={story.image}
          alt={altText[story.id] ?? ""}
        />
        <div className="bs-nr-dialog-copy">
          <StoryMeta story={story} />
          <h3>{story.title}</h3>
          <p className="bs-nr-dialog-summary">{story.summary}</p>
          <div className="bs-nr-dialog-foot">
            <a
              href={`mailto:${mediaEmail}?subject=${encodeURIComponent(story.title)}`}
            >
              Media enquiries
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <span>{mediaEmail}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Newsroom() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = [
    "All",
    ...new Set(newsroomStories.map((story) => story.category)),
  ];
  const countFor = (item: string) =>
    item === "All"
      ? newsroomStories.length
      : newsroomStories.filter((story) => story.category === item).length;

  const searching = query.trim().length > 0;
  const visible = newsroomStories.filter((story) => {
    const inCategory = category === "All" || story.category === category;
    const inSearch =
      !searching ||
      [story.title, story.summary, story.category]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    /* The featured story leads the page, so it leaves the grid only in
       the default view. Filtering or searching brings it back. */
    const isFeaturedDuplicate =
      story.id === featured.id && category === "All" && !searching;
    return inCategory && inSearch && !isFeaturedDuplicate;
  });

  const openStory =
    newsroomStories.find((story) => story.id === params.get("story")) ?? null;

  const readStory = (story: Story) => setParams({ story: story.id });
  const closeStory = () => setParams({});

  return (
    <div className="bs-site">
      <BroadStreetHeader active="newsroom" />
      <main id="page-content" tabIndex={-1}>
        <section className="bs-hero bs-page-hero" aria-labelledby="bs-nr-title">
          <div className="bs-container">
            <nav className="bs-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Newsroom</span>
            </nav>
            <div className="bs-hero-copy">
              <h1 id="bs-nr-title">News from across the group.</h1>
              <p>
                Announcements, results and perspectives from Broad Street
                Bank, Capital Markets, Asset Management and Insurance.
              </p>
            </div>

            <article className="bs-nr-featured">
              <figure>
                <img
                  src={featured.image}
                  alt={altText[featured.id] ?? ""}
                />
              </figure>
              <div className="bs-nr-featured-copy">
                <p className="bs-section-label bs-section-label-light">
                  Latest story
                </p>
                <StoryMeta story={featured} light />
                <h2>{featured.title}</h2>
                <p className="bs-nr-featured-summary">{featured.summary}</p>
                <button
                  type="button"
                  className="bs-button bs-button-rosewood"
                  onClick={() => readStory(featured)}
                  aria-haspopup="dialog"
                >
                  Read story
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </section>

        <section className="bs-section bs-nr-section" aria-labelledby="bs-nr-stories-title">
          <div className="bs-container">
            <div className="bs-section-head">
              <div>
                <p className="bs-section-label">Stories</p>
                <h2 id="bs-nr-stories-title" className="bs-section-title">
                  {category === "All" ? "All stories." : `${category}.`}
                </h2>
              </div>
              <p className="bs-nr-count" role="status">
                Showing {visible.length}{" "}
                {visible.length === 1 ? "story" : "stories"}
                {category === "All" && !searching
                  ? ", with the latest story above."
                  : "."}
              </p>
            </div>

            <div className="bs-nr-toolbar">
              <div
                className="bs-nr-filters"
                role="group"
                aria-label="Filter stories by category"
              >
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={
                      category === item
                        ? "bs-nr-filter bs-nr-filter-active"
                        : "bs-nr-filter"
                    }
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                    <sup>{countFor(item)}</sup>
                  </button>
                ))}
              </div>
              <label className="bs-nr-search">
                <Search size={17} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search stories"
                  aria-label="Search stories"
                />
              </label>
            </div>

            {visible.length ? (
              <div className="bs-nr-grid">
                {visible.map((story) => (
                  <StoryCard key={story.id} story={story} onRead={readStory} />
                ))}
              </div>
            ) : (
              <div className="bs-nr-empty">
                <p>No stories match your search.</p>
                <button
                  type="button"
                  className="bs-text-link"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Clear search and filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="bs-investor-cta" aria-labelledby="bs-nr-media-title">
          <div className="bs-container bs-investor-cta-inner">
            <div>
              <p className="bs-section-label bs-section-label-light">
                Media enquiries
              </p>
              <h2 id="bs-nr-media-title" className="bs-section-title">
                Talk to the media team.
              </h2>
              <p className="bs-lede bs-lede-light">
                For interviews, statements and background on any story here,
                contact the group media team at {mediaEmail}.
              </p>
            </div>
            <div className="bs-investor-cta-actions">
              <a
                className="bs-button bs-button-rosewood"
                href={`mailto:${mediaEmail}`}
              >
                Media enquiries
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <Link className="bs-button bs-button-white" to="/contact">
                Contact us
              </Link>
            </div>
          </div>
          <div className="bs-container">
            <BroadStreetCtaLinks
              links={[
                ["Investor centre", "/investors"],
                ["Our businesses", "/businesses"],
                ["Careers", "/careers"],
                ["Contact us", "/contact"],
              ]}
            />
          </div>
        </section>
      </main>
      {openStory && <StoryDialog story={openStory} onClose={closeStory} />}
      <BroadStreetFooter />
    </div>
  );
}
