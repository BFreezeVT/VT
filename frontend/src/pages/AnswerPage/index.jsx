import { stringifyJsonLd } from "@/lib/jsonLd";
import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import answerPagesData from "../../data/answerPagesData";
import { ALL_TESTIMONIALS } from "../Testimonials/testimonialsData";
import NotFound from "../NotFound";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import Breadcrumbs from "../../components/Breadcrumbs";

// Buyer answer page: the direct answer comes first, then the reasoning,
// a named client testimonial, FAQs with FAQPage schema, and the next step.
export default function AnswerPage() {
  const { answerSlug } = useParams();
  const page = answerPagesData.find((p) => p.slug === answerSlug);

  useEffect(() => {
    if (!page) return undefined;
    document.title = page.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", page.metaDescription);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", `https://www.veracitytechmn.com/answers/${page.slug}`);
    return () => {
      document.title = "Veracity Technologies | AI-Powered Cybersecurity & Managed IT";
      if (canonical) canonical.setAttribute("href", "https://www.veracitytechmn.com/");
    };
  }, [page]);

  if (!page) {
    return <NotFound />;
  }

  const testimonial = ALL_TESTIMONIALS[page.testimonialIndex];
  const pageUrl = `https://www.veracitytechmn.com/answers/${page.slug}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: page.question, acceptedAnswer: { "@type": "Answer", text: page.directAnswer } },
      ...page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    ],
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
      { "@type": "ListItem", position: 2, name: page.question, item: pageUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid={`answer-page-${page.slug}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd(breadcrumbSchema) }} />
      <SiteHeader />
      <main role="main">
        <section className="py-24 lg:py-28">
          <div className="max-w-4xl mx-auto px-6">
            <Breadcrumbs items={[{ label: "Answers" }, { label: page.question }]} />
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white mb-8" style={{ fontFamily: "Outfit" }}>
              {page.question}
            </h1>
            <div className="bg-white/5 border border-white/10 rounded-lg p-6 sm:p-8 mb-12">
              <p className="overline text-[#0077B3] mb-3">The short answer</p>
              <p className="text-base md:text-lg text-white leading-relaxed">{page.directAnswer}</p>
            </div>

            {page.sections.map((section) => (
              <section key={section.title} className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4" style={{ fontFamily: "Outfit" }}>{section.title}</h2>
                <p className="text-base text-[#c7d5e4] leading-relaxed">{section.body}</p>
              </section>
            ))}

            {testimonial ? (
              <figure className="bg-white rounded-lg p-6 sm:p-8 my-12">
                <blockquote className="text-base md:text-lg text-[#1c2f4a] leading-relaxed mb-4">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm text-[#33475e]">
                  <span className="font-bold">{testimonial.name}</span>, {testimonial.title}, {testimonial.company}
                </figcaption>
              </figure>
            ) : null}

            <section className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6" style={{ fontFamily: "Outfit" }}>Common questions</h2>
              {page.faqs.map((faq) => (
                <div key={faq.q} className="border-b border-white/10 py-5">
                  <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-base text-[#c7d5e4] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Outfit" }}>Keep reading</h2>
              <ul className="space-y-2">
                {page.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-[#7fc4e8] hover:text-white transition-colors underline underline-offset-4">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <div className="bg-white/5 border border-white/10 rounded-lg p-6 sm:p-8 text-center">
              <p className="text-lg text-white font-semibold mb-4">Start with your score, then decide what deserves a conversation.</p>
              <Link
                to="/business-technology-assessment#start"
                className="inline-flex items-center justify-center bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold text-base px-8 h-12 transition-colors mr-3 mb-3"
              >
                Start Your Business Technology Assessment
              </Link>
              <Link
                to="/discovery-call"
                className="inline-flex items-center justify-center bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold text-base px-8 h-12 transition-colors"
              >
                Book a Discovery Call
              </Link>
              <p className="text-sm text-[#94a8be] mt-4">
                Prefer to talk now? Call{" "}
                <a href="tel:9529417333" className="text-white hover:text-[#0077B3] transition-colors">(952) 941-7333</a>.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
