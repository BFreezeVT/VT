import Breadcrumbs from "../../components/Breadcrumbs";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";

export default function IndustryHero({ industry, Icon }) {
  return (
    <section data-testid="industry-hero" aria-label={`${industry.name} IT and cybersecurity services`} className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: "Industries", to: "/industries" }, { label: industry.name }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <Icon className="w-5 h-5 text-[#0077B3]" />
              <p className="overline text-[#0077B3]">{industry.name} IT &amp; Cybersecurity</p>
            </div>
            <h1
              data-testid="industry-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6"
              style={{ fontFamily: "Outfit" }}
            >
              {industry.headline}
            </h1>
            <p data-testid="industry-subhead" className="text-base md:text-lg text-[#94a8be] leading-relaxed mb-8 max-w-2xl">
              {industry.subhead}
            </p>
            <Link to="/business-technology-assessment#start" data-testid="industry-hero-cta">
              <Button className="bg-white text-[#1e6bb8] hover:bg-white/90 rounded-sm font-bold text-base px-8 h-12 whitespace-normal h-auto min-h-12 max-w-full text-center">
                {industry.ctaText}
              </Button>
            </Link>
          </div>
          <div
            data-testid="industry-hero-stat"
            className="order-1 lg:order-2 lg:col-span-5 border-t-4 border-[#0077B3] lg:border-t-0 lg:border-l-4 pt-8 lg:pt-2 lg:pl-12"
          >
            <p
              className="stat-number text-7xl sm:text-8xl font-extrabold tracking-tight leading-none text-white mb-4 break-words"
              style={{ fontFamily: "Outfit" }}
            >
              {industry.heroStat.value}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-[#94a8be] max-w-sm">{industry.heroStat.label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
