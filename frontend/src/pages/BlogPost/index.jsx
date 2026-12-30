import { stringifyJsonLd } from "@/lib/jsonLd";
import { useState, useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { Clock, CalendarDays } from "lucide-react";
import { Button } from "../../components/ui/button";
import axios from "axios";
import RelatedArticlesCarousel from "../../sections/RelatedArticlesCarousel";
import Breadcrumbs from "../../components/Breadcrumbs";
import { getBlogCategoryImage } from "../../data/blogCategoryImages";
import { getChecklistForPost } from "../../data/blogChecklists";
import { renderContent } from "./blogContentRenderer";
import { buildArticleSchema, buildBreadcrumbSchema } from "./blogPostSchemas";
import BlogPostNav from "./BlogPostNav";
import BlogPostFooter from "./BlogPostFooter";
import BlogRelatedResources from "./BlogRelatedResources";
import ShareButtons from "./ShareButtons";
import ChecklistDownload from "./ChecklistDownload";
import legacyBlogRedirects from "../../data/legacyBlogRedirects";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/blog/${slug}`),
      // Lightweight related-posts payload (8 posts, no content bodies) instead
      // of the full post list, which was only used for the related carousel.
      axios.get(`${API}/blog/${slug}/related`),
    ]).then(([postRes, relatedRes]) => {
      setPost(postRes.data);
      document.title = postRes.data.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", postRes.data.excerpt);
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", `https://www.veracitytechmn.com/resources/${slug}`);

      const categoryImage = getBlogCategoryImage(postRes.data.category);
      const categoryOgImage = `https://www.veracitytechmn.com${categoryImage.replace("-512.webp", "-og.jpg")}`;
      const postUrl = `https://www.veracitytechmn.com/resources/${slug}`;
      const ogTags = [
        ['meta[property="og:url"]', "content", postUrl],
        ['meta[property="og:image"]', "content", categoryOgImage],
        ['meta[property="og:image:alt"]', "content", `${postRes.data.title} - ${postRes.data.category}`],
        ['meta[property="og:title"]', "content", postRes.data.title],
        ['meta[property="og:description"]', "content", postRes.data.excerpt],
        ['meta[name="twitter:url"]', "content", postUrl],
        ['meta[name="twitter:image"]', "content", categoryOgImage],
        ['meta[name="twitter:image:alt"]', "content", `${postRes.data.title} - ${postRes.data.category}`],
        ['meta[name="twitter:title"]', "content", postRes.data.title],
        ['meta[name="twitter:description"]', "content", postRes.data.excerpt],
      ];
      ogTags.forEach(([selector, attr, value]) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
      });

      setRelatedPosts(relatedRes.data);
    }).catch(() => setPost(null))
      .finally(() => setLoading(false));

    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute("content", "Managed IT & cybersecurity for Minnesota businesses, powered by AI and automation. SOC 2. Named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Free assessment available.");
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
      const defaults = [
        ['meta[property="og:url"]', "content", "https://www.veracitytechmn.com/"],
        ['meta[property="og:image"]', "content", "https://www.veracitytechmn.com/og-image.jpg"],
        ['meta[property="og:image:alt"]', "content", "Veracity Technologies - AI Automation and Managed Intelligence"],
        ['meta[property="og:title"]', "content", "Managed IT & Cybersecurity Built for AI + Automation | Veracity Technologies"],
        ['meta[property="og:description"]', "content", "Managed IT and cybersecurity for Minnesota businesses, delivered through AI, automation, and proactive intelligence. Free business technology assessment."],
        ['meta[name="twitter:url"]', "content", "https://www.veracitytechmn.com/"],
        ['meta[name="twitter:image"]', "content", "https://www.veracitytechmn.com/og-image.jpg"],
        ['meta[name="twitter:image:alt"]', "content", "Veracity Technologies - AI Automation and Managed Intelligence"],
        ['meta[name="twitter:title"]', "content", "Managed IT & Cybersecurity, Evolved | Veracity Technologies"],
        ['meta[name="twitter:description"]', "content", "Managed IT and cybersecurity delivered through AI, automation, and proactive intelligence. Minnesota businesses trust Veracity."],
      ];
      defaults.forEach(([selector, attr, value]) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute(attr, value);
      });
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1c2f4a] flex items-center justify-center">
        <p className="text-[#94a8be]">Loading...</p>
      </div>
    );
  }

  if (!post) {
    const newSlug = legacyBlogRedirects[slug];
    if (newSlug) {
      return <Navigate to={`/resources/${newSlug}`} replace />;
    }
    return (
      <div className="min-h-screen bg-[#1c2f4a] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "Outfit" }}>Article Not Found</h1>
          <Link to="/resources" className="text-[#0077B3] hover:text-white">Back to Resources</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid={`blog-post-${post.slug}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildArticleSchema(post)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(buildBreadcrumbSchema(post)) }} />

      <BlogPostNav />

      <main role="main">
        <article className="py-20 lg:py-28" aria-label={post.title}>
          <div className="max-w-3xl mx-auto px-6">
            <Breadcrumbs items={[{ label: "Resources", to: "/resources" }, { label: post.title }]} />

            <img
              src={getBlogCategoryImage(post.category)}
              alt={`${post.category} illustration`}
              data-testid="blog-post-hero-image"
              className="w-full h-52 sm:h-64 object-contain bg-[#0a1220] rounded-sm mb-8"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={512}
              height={512}
            />

            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] uppercase tracking-wider text-[#0077B3] border border-[#0077B3]/30 px-2 py-0.5">
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-[#94a8be]/60 text-xs">
                <Clock className="w-3 h-3" /> {post.read_time}
              </span>
              <span className="text-[#94a8be]/60 text-xs">{post.published_date}</span>
            </div>

            <h1
              data-testid="blog-post-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-5"
              style={{ fontFamily: "Outfit" }}
            >
              {post.title}
            </h1>

            <div data-testid="blog-post-byline" className="flex items-center gap-3 mb-8 text-sm">
              <img
                src="/images/logo-circle-300.webp"
                alt="Veracity Technologies Team"
                className="w-8 h-8 rounded-full object-cover"
                loading="lazy"
                width={32}
                height={32}
              />
              <div className="flex flex-col leading-tight">
                <span className="text-white font-medium">By Veracity Technologies Team</span>
                <span className="flex items-center gap-1.5 text-[#94a8be] text-xs">
                  <CalendarDays className="w-3 h-3" /> {post.published_date}
                </span>
              </div>
            </div>

            <p className="text-[#0077B3] text-lg leading-relaxed mb-10 border-l-2 border-[#0077B3] pl-5">
              {post.excerpt}
            </p>

            <ShareButtons post={post} />

            <div data-testid="blog-post-content" className="prose-custom">
              {renderContent(post.content)}
            </div>

            {getChecklistForPost(post.slug) && (
              <ChecklistDownload checklist={getChecklistForPost(post.slug)} post={post} />
            )}

            {/* CTA */}
            <div className="mt-16 grid-border-card p-8 text-center">
              <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: "Outfit" }}>
                Ready to strengthen your security posture?
              </h3>
              <p className="text-[#94a8be] text-sm mb-6">
                Start with the free Business Technology Assessment. See your score before any form.
              </p>
              <Link to="/business-technology-assessment#start">
                <Button className="bg-[#0077B3] hover:bg-[#0077B3]/90 text-white rounded-sm font-semibold px-8 h-11">
                  Start Your Business Technology Assessment
                </Button>
              </Link>
            </div>

            <BlogRelatedResources post={post} />

            {/* Related Articles - carousel, prioritizing same category */}
            <RelatedArticlesCarousel currentSlug={post.slug} category={post.category} allPosts={relatedPosts} />

            {/* Visible last updated */}
            <p className="mt-10 text-[#94a8be]/40 text-xs flex items-center gap-1">
              <CalendarDays className="w-3 h-3" /> Published {post.published_date} &middot; Last reviewed {post.published_date}
            </p>
          </div>
        </article>
      </main>

      <BlogPostFooter />
    </div>
  );
}
