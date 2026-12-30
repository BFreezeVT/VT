import { stringifyJsonLd } from "@/lib/jsonLd";
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Phone, Clock, ArrowRight, Search, X } from "lucide-react";
import axios from "axios";
import Breadcrumbs from "../components/Breadcrumbs";
import { getBlogCategoryImage } from "../data/blogCategoryImages";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const categoryColors = {
  "AI & Cybersecurity": "text-[#FF5722] border-[#FF5722]/30",
  "AI & Automation": "text-[#FF5722] border-[#FF5722]/30",
  "Compliance": "text-[#0077B3] border-[#0077B3]/30",
  "Construction": "text-[#0077B3] border-[#0077B3]/30",
  "Manufacturing": "text-[#0077B3] border-[#0077B3]/30",
  "Financial Services": "text-[#0077B3] border-[#0077B3]/30",
  "Managed IT": "text-[#0077B3] border-[#0077B3]/30",
  "Cybersecurity": "text-[#FF5722] border-[#FF5722]/30",
  "Business Continuity": "text-[#0077B3] border-[#0077B3]/30",
};

const personaShelves = [
  {
    id: "owners",
    testId: "resources-shelf-owners",
    heading: "For Owners",
    patterns: [/\bowner/i, /\bbusiness/i],
  },
  {
    id: "cfos",
    testId: "resources-shelf-cfos",
    heading: "For CFOs",
    patterns: [/\bcfo/i, /\bbudget/i, /\bcost/i, /\broi\b/i],
  },
  {
    id: "compliance",
    testId: "resources-shelf-compliance",
    heading: "For Compliance",
    patterns: [/\bcompliance/i, /\baudit/i, /\bhipaa\b/i, /\bcmmc\b/i],
  },
];

function getPostKey(post, fallback) {
  return String(post?.slug || post?.title || fallback);
}

function parsePublishedDate(value) {
  if (!value) return null;
  const timestamp = Date.parse(String(value));
  return Number.isFinite(timestamp) ? timestamp : null;
}

function sortDistinctPostsByRecency(posts) {
  const sorted = posts
    .map((post, index) => ({ post, index, timestamp: parsePublishedDate(post?.published_date) }))
    .sort((a, b) => {
      const aTime = a.timestamp === null ? -Infinity : a.timestamp;
      const bTime = b.timestamp === null ? -Infinity : b.timestamp;
      if (aTime !== bTime) return bTime - aTime;
      return a.index - b.index;
    });

  const seen = new Set();
  const distinct = [];
  sorted.forEach(({ post, index }) => {
    const key = getPostKey(post, index);
    if (!seen.has(key)) {
      seen.add(key);
      distinct.push(post);
    }
  });
  return distinct;
}

function postMatchesShelf(post, patterns) {
  const haystack = [post?.category, post?.title, post?.excerpt].filter(Boolean).join(" ");
  return patterns.some((pattern) => pattern.test(haystack));
}

function MagazineCard({ post }) {
  return (
    <Link
      to={`/resources/${post.slug}`}
      className="grid-border-card overflow-hidden group hover:border-[#0077B3] transition-colors block flex flex-col"
    >
      <img
        src={getBlogCategoryImage(post.category)}
        alt={`${post.category} illustration`}
        className="w-full h-32 object-cover"
        loading="lazy"
        width={512}
        height={512}
      />
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-[10px] uppercase tracking-wider border px-2 py-0.5 ${categoryColors[post.category] || "text-[#0077B3] border-white/10"}`}>
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-[#94a8be]/60 text-xs">
            <Clock className="w-3 h-3" /> {post.read_time}
          </span>
        </div>
        <h3
          className="text-white font-bold text-lg mb-4 group-hover:text-[#0077B3] transition-colors leading-tight flex-1"
          style={{ fontFamily: "Outfit" }}
        >
          {post.title}
        </h3>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
          <span className="text-xs text-[#94a8be]/60">{post.published_date}</span>
          <span className="text-[#0077B3] text-sm font-medium flex items-center gap-1 group-hover:text-white transition-colors">
            Read <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function ShelfCard({ post }) {
  return (
    <Link
      to={`/resources/${post.slug}`}
      className="grid-border-card group hover:border-[#0077B3] transition-colors block p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <span className={`text-[10px] uppercase tracking-wider border px-2 py-0.5 ${categoryColors[post.category] || "text-[#0077B3] border-white/10"}`}>
          {post.category}
        </span>
        <span className="flex items-center gap-1 text-[#94a8be]/60 text-xs">
          <Clock className="w-3 h-3" /> {post.read_time}
        </span>
      </div>
      <h3
        className="text-white font-bold text-base mb-3 group-hover:text-[#0077B3] transition-colors leading-tight"
        style={{ fontFamily: "Outfit" }}
      >
        {post.title}
      </h3>
      <span className="text-xs text-[#94a8be]/60">{post.published_date}</span>
    </Link>
  );
}

export default function BlogIndex() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const title = "Resources & Insights | Veracity Technologies";
    const desc = "Cybersecurity insights, compliance guides, and AI security resources for construction, financial services, and manufacturing from Veracity Technologies.";
    const url = "https://www.veracitytechmn.com/resources";
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", desc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
    const ogTags = [
      ['meta[property="og:url"]', "content", url],
      ['meta[property="og:title"]', "content", title],
      ['meta[property="og:description"]', "content", desc],
      ['meta[name="twitter:url"]', "content", url],
      ['meta[name="twitter:title"]', "content", title],
      ['meta[name="twitter:description"]', "content", desc],
    ];
    ogTags.forEach(([selector, attr, value]) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    });

    axios.get(`${API}/blog`)
      .then((res) => setPosts(res.data))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));

    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
      const defaults = [
        ['meta[property="og:url"]', "content", "https://www.veracitytechmn.com/"],
        ['meta[property="og:title"]', "content", "Managed IT & Cybersecurity Built for AI + Automation | Veracity Technologies"],
        ['meta[property="og:description"]', "content", "Managed IT and cybersecurity for Minnesota businesses, delivered through AI, automation, and proactive intelligence. Free business technology assessment."],
        ['meta[name="twitter:url"]', "content", "https://www.veracitytechmn.com/"],
        ['meta[name="twitter:title"]', "content", "Managed IT & Cybersecurity, Evolved | Veracity Technologies"],
        ['meta[name="twitter:description"]', "content", "Managed IT and cybersecurity delivered through AI, automation, and proactive intelligence. Minnesota businesses trust Veracity."],
      ];
      defaults.forEach(([selector, attr, value]) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
      });
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category))).sort();
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch = !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [posts, searchQuery, selectedCategory]);

  const showMagazine = !loading && posts.length > 0 && !searchQuery.trim() && selectedCategory === "All";

  const magazine = useMemo(() => {
    const sortedDistinctPosts = sortDistinctPostsByRecency(posts);
    return {
      featuredPost: sortedDistinctPosts[0] || null,
      startHerePosts: sortedDistinctPosts.slice(1, 4),
      shelves: personaShelves
        .map((shelf) => ({
          ...shelf,
          posts: sortedDistinctPosts
            .filter((post) => postMatchesShelf(post, shelf.patterns))
            .slice(0, 3),
        }))
        .filter((shelf) => shelf.posts.length > 0),
    };
  }, [posts]);

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="blog-index">
      <SiteHeader />

      <main role="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Resources & Insights - Cybersecurity Intelligence",
          description: "Cybersecurity insights, compliance guides, and AI security resources for construction, financial services, and manufacturing from Veracity Technologies.",
          url: "https://www.veracitytechmn.com/resources",
          publisher: { "@type": "Organization", name: "Veracity Technologies" },
          inLanguage: "en-US",
        }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
            { "@type": "ListItem", position: 2, name: "Resources", item: "https://www.veracitytechmn.com/resources" },
          ],
        }) }} />
        <section className="py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6">
            <Breadcrumbs items={[{ label: "Resources" }]} />
            <p className="overline text-[#0077B3] mb-4">Resources &amp; Insights</p>
            <h1
              data-testid="blog-heading"
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6"
              style={{ fontFamily: "Outfit" }}
            >
              Cybersecurity Intelligence for Regulated Industries
            </h1>
            <p className="text-[#94a8be] text-base max-w-2xl mb-10">
              Practical guides, threat analysis, and compliance insights from the Veracity Technologies team.
            </p>

            {/* Search + Category Filter */}
            <div className="mb-10 space-y-5">
              <div className="relative max-w-md">
                <Search className="w-4 h-4 text-[#94a8be] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  data-testid="resources-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full bg-white/[0.03] border border-white/10 focus:border-[#0077B3] rounded-sm pl-11 pr-10 py-3 text-white text-sm placeholder:text-[#94a8be]/60 outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    data-testid="resources-search-clear"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a8be] hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2 min-h-9" data-testid="resources-category-filters">
                {loading ? (
                  [96, 120, 88, 112, 104, 92, 116, 84].map((w, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      style={{ width: w }}
                      className="h-[30px] rounded-sm border border-white/10 bg-white/[0.03] animate-pulse"
                    />
                  ))
                ) : (
                  categories.map((cat) => (
                    <button
                      key={cat}
                      data-testid={`category-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs font-medium px-4 py-2 border rounded-sm transition-colors ${
                        selectedCategory === cat
                          ? "bg-[#0077B3] border-[#0077B3] text-white"
                          : "border-white/10 text-[#94a8be] hover:border-[#0077B3] hover:text-white"
                      }`}
                    >
                      {cat}
                    </button>
                  ))
                )}
              </div>

              <p data-testid="resources-result-count" className="text-[#94a8be]/60 text-xs">
                {loading ? "Loading articles..." : `Showing ${filteredPosts.length} of ${posts.length} articles`}
              </p>
            </div>

            {showMagazine && magazine.featuredPost && (
              <>
                <section data-testid="resources-featured" aria-label="Featured story" className="mb-14">
                  <p className="overline text-[#FF5722] mb-4">Featured story</p>
                  <Link
                    to={`/resources/${magazine.featuredPost.slug}`}
                    className="grid-border-card overflow-hidden group hover:border-[#0077B3] transition-colors grid md:grid-cols-2"
                  >
                    <img
                      src={getBlogCategoryImage(magazine.featuredPost.category)}
                      alt={`${magazine.featuredPost.category} illustration`}
                      className="w-full h-64 md:h-full md:min-h-[360px] object-cover"
                      loading="lazy"
                      width={512}
                      height={512}
                    />
                    <div className="p-8 lg:p-10 flex flex-col">
                      <div className="flex flex-wrap items-center gap-3 mb-5">
                        <span className={`text-[10px] uppercase tracking-wider border px-2 py-0.5 ${categoryColors[magazine.featuredPost.category] || "text-[#0077B3] border-white/10"}`}>
                          {magazine.featuredPost.category}
                        </span>
                        <span className="flex items-center gap-1 text-[#94a8be]/60 text-xs">
                          <Clock className="w-3 h-3" /> {magazine.featuredPost.read_time}
                        </span>
                        <span className="text-xs text-[#94a8be]/60">{magazine.featuredPost.published_date}</span>
                      </div>
                      <h2
                        className="text-white font-extrabold text-3xl lg:text-4xl mb-4 group-hover:text-[#0077B3] transition-colors leading-tight"
                        style={{ fontFamily: "Outfit" }}
                      >
                        {magazine.featuredPost.title}
                      </h2>
                      <p className="text-[#94a8be] text-base leading-relaxed mb-8 flex-1">
                        {magazine.featuredPost.excerpt}
                      </p>
                      <span className="text-[#0077B3] text-sm font-semibold flex items-center gap-2 group-hover:text-white transition-colors">
                        Read the featured story <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </section>

                <section data-testid="resources-start-here" aria-label="Start Here" className="mb-14">
                  <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                    <h2 className="text-white font-extrabold text-2xl sm:text-3xl" style={{ fontFamily: "Outfit" }}>
                      Start Here
                    </h2>
                    <p className="text-[#94a8be] text-sm">Three recent reads to get oriented.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {magazine.startHerePosts.map((post, i) => (
                      <MagazineCard key={getPostKey(post, i)} post={post} />
                    ))}
                  </div>
                </section>

                {magazine.shelves.map((shelf) => (
                  <section
                    key={shelf.id}
                    data-testid={shelf.testId}
                    aria-label={shelf.heading}
                    className="mb-12"
                  >
                    <h2 className="text-white font-extrabold text-2xl sm:text-3xl mb-6" style={{ fontFamily: "Outfit" }}>
                      {shelf.heading}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {shelf.posts.map((post, i) => (
                        <ShelfCard key={getPostKey(post, i)} post={post} />
                      ))}
                    </div>
                  </section>
                ))}

                <div className="border-t border-white/10 pt-10 mb-8">
                  <h2 className="text-white font-extrabold text-2xl sm:text-3xl" style={{ fontFamily: "Outfit" }}>
                    All articles
                  </h2>
                </div>
              </>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="grid-border-card overflow-hidden flex flex-col">
                    <div className="w-full h-32 bg-white/[0.03] animate-pulse" />
                    <div className="p-6 flex flex-col flex-1">
                      <div className="h-3 w-24 bg-white/[0.06] rounded-sm mb-4 animate-pulse" />
                      <div className="h-5 w-full bg-white/[0.06] rounded-sm mb-3 animate-pulse" />
                      <div className="h-5 w-3/4 bg-white/[0.06] rounded-sm mb-4 animate-pulse" />
                      <div className="h-3 w-full bg-white/[0.04] rounded-sm mb-2 animate-pulse" />
                      <div className="h-3 w-5/6 bg-white/[0.04] rounded-sm mb-4 animate-pulse" />
                      <div className="h-3 w-20 bg-white/[0.04] rounded-sm mt-auto pt-4 animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPosts.length === 0 ? (
              <div data-testid="resources-empty-state" className="text-center py-20">
                <p className="text-white font-semibold text-lg mb-2" style={{ fontFamily: "Outfit" }}>No articles found</p>
                <p className="text-[#94a8be] text-sm mb-6">Try a different search term or category.</p>
                <button
                  data-testid="resources-reset-filters"
                  onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
                  className="text-[#0077B3] hover:text-white text-sm font-medium transition-colors"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPosts.map((post, i) => (
                  <Link
                    key={post.slug}
                    to={`/resources/${post.slug}`}
                    data-testid={`blog-card-${i}`}
                    className="grid-border-card overflow-hidden group hover:border-[#0077B3] transition-colors block flex flex-col"
                  >
                    <img
                      src={getBlogCategoryImage(post.category)}
                      alt={`${post.category} illustration`}
                      data-testid={`blog-card-image-${i}`}
                      className="w-full h-32 object-cover"
                      loading="lazy"
                      width={512}
                      height={512}
                    />
                    <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-[10px] uppercase tracking-wider border px-2 py-0.5 ${categoryColors[post.category] || "text-[#0077B3] border-white/10"}`}>
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-[#94a8be]/60 text-xs">
                        <Clock className="w-3 h-3" /> {post.read_time}
                      </span>
                    </div>
                    <h2
                      className="text-white font-bold text-lg mb-3 group-hover:text-[#0077B3] transition-colors leading-tight"
                      style={{ fontFamily: "Outfit" }}
                    >
                      {post.title}
                    </h2>
                    <p className="text-[#94a8be] text-sm leading-relaxed mb-4 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10">
                      <span className="text-xs text-[#94a8be]/60">{post.published_date}</span>
                      <span className="text-[#0077B3] text-sm font-medium flex items-center gap-1 group-hover:text-white transition-colors">
                        Read <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
