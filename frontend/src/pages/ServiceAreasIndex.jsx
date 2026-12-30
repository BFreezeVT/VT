import { stringifyJsonLd } from "@/lib/jsonLd";
import { Link } from "react-router-dom";
import { MapPin, Phone, ArrowRight, ChevronLeft } from "lucide-react";
import { useEffect } from "react";
import { Button } from "../components/ui/button";
import cityData from "../data/cityData";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const HQ = { lat: 44.9133, lng: -93.4688 };

const REGIONS = [
  { name: "Central Metro", color: "#f2b33d" },
  { name: "Northwest Metro", color: "#38bdf8" },
  { name: "Northeast Metro", color: "#34d399" },
  { name: "Southwest Metro", color: "#fb923c" },
  { name: "Southeast Metro", color: "#a78bfa" },
];

function haversineMiles(lat, lng) {
  const earthRadiusMiles = 3958.8;
  const toRadians = (degrees) => (degrees * Math.PI) / 180;
  const dLat = toRadians(lat - HQ.lat);
  const dLng = toRadians(lng - HQ.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(HQ.lat)) * Math.cos(toRadians(lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusMiles * Math.asin(Math.sqrt(a));
}

function getRegion(city) {
  if (haversineMiles(city.lat, city.lng) <= 12) return REGIONS[0];
  if (city.lat >= HQ.lat) return city.lng >= HQ.lng ? REGIONS[2] : REGIONS[1];
  return city.lng >= HQ.lng ? REGIONS[4] : REGIONS[3];
}

// Plotted map projection: longitude is scaled by the cosine of the HQ
// latitude so east-west distances are not stretched, then latitude and
// longitude are scaled uniformly into the SVG viewBox. No external tiles.
const MAP_WIDTH = 720;
const MAP_HEIGHT = 620;
const MAP_PADDING = 40;
const minLat = Math.min(...cityData.map((city) => city.lat));
const maxLat = Math.max(...cityData.map((city) => city.lat));
const minLng = Math.min(...cityData.map((city) => city.lng));
const maxLng = Math.max(...cityData.map((city) => city.lng));
const lngScaleFactor = Math.cos((HQ.lat * Math.PI) / 180);
const projectedWidth = (maxLng - minLng) * lngScaleFactor;
const projectedHeight = maxLat - minLat;
const mapScale = Math.min(
  (MAP_WIDTH - MAP_PADDING * 2) / projectedWidth,
  (MAP_HEIGHT - MAP_PADDING * 2) / projectedHeight
);
const mapOffsetX = (MAP_WIDTH - projectedWidth * mapScale) / 2;
const mapOffsetY = (MAP_HEIGHT - projectedHeight * mapScale) / 2;

function projectPoint(lat, lng) {
  return {
    x: mapOffsetX + (lng - minLng) * lngScaleFactor * mapScale,
    y: mapOffsetY + (maxLat - lat) * mapScale,
  };
}

const gridLatitudes = [];
for (let lat = Math.ceil(minLat * 4) / 4; lat <= maxLat; lat += 0.25) gridLatitudes.push(lat);
const gridLongitudes = [];
for (let lng = Math.ceil(minLng * 4) / 4; lng <= maxLng; lng += 0.25) gridLongitudes.push(lng);

export default function ServiceAreasIndex() {
  const groupedCities = REGIONS.map((region) => ({
    region,
    cities: cityData.filter((city) => getRegion(city).name === region.name),
  }));
  const hqPoint = projectPoint(HQ.lat, HQ.lng);
  useEffect(() => {
    const title = "IT Support Service Areas | Veracity Technologies";
    const desc = "Veracity Technologies provides managed IT services and cybersecurity across 65 service areas in the Minneapolis-St. Paul metro and Central Minnesota.";
    const url = "https://www.veracitytechmn.com/service-areas";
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

  return (
    <div className="min-h-screen bg-[#1c2f4a]" data-testid="service-areas-index">
      {/* Nav */}
      <SiteHeader />

      <main role="main">
        {/* Hero */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "IT Support Service Areas - Minneapolis-St. Paul Metro",
          description: "Veracity Technologies provides managed IT services and cybersecurity across 65 service areas in the Minneapolis-St. Paul metro and Central Minnesota.",
          url: "https://www.veracitytechmn.com/service-areas",
          publisher: { "@type": "Organization", name: "Veracity Technologies" },
        }) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: stringifyJsonLd({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
            { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://www.veracitytechmn.com/service-areas" },
          ],
        }) }} />
        <section className="py-24 lg:py-32" aria-label="Service areas overview">
          <div className="max-w-7xl mx-auto px-6">
            <Link to="/" className="inline-flex items-center gap-1 text-[#0077B3] text-sm mb-6 hover:text-white transition-colors">
              <ChevronLeft className="w-3 h-3" /> Back to Home
            </Link>
            <p className="overline text-[#0077B3] mb-4">Service Areas</p>
            <h1
              data-testid="areas-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              IT Support Across the Twin Cities Metro
            </h1>
            <p className="text-base md:text-lg text-[#94a8be] leading-relaxed max-w-3xl mb-4">
              We provide managed IT services and cybersecurity to {cityData.length} service areas across the Minneapolis-St. Paul metro area. 
              Each city page below features localized content specific to the industries, challenges, and opportunities in that community.
            </p>
            <p className="text-sm text-[#94a8be]/60">Headquartered at 5929 Baker Rd, Suite 420, Minnetonka, MN 55345</p>
          </div>
        </section>

        {/* Plotted map of every service area */}
        <section className="pb-16 lg:pb-20" aria-label="Map of service area cities">
          <div className="max-w-7xl mx-auto px-6">
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-3"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Find Your Community on the Map
            </h2>
            <p className="text-base text-[#94a8be] leading-relaxed max-w-3xl mb-8">
              Each dot is one of our {cityData.length} service areas, plotted by its location
              relative to our Minnetonka headquarters. Select a dot to open that city page, or
              browse the same cities grouped by region below.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 border border-white/10 bg-[#16263d] p-4 sm:p-6">
                <svg
                  viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                  className="w-full h-auto block"
                  role="group"
                  aria-label={`Map plotting ${cityData.length} service area cities around the Minnetonka headquarters`}
                  data-testid="service-areas-map"
                >
                  <rect x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} fill="#16263d" />
                  {gridLatitudes.map((lat) => {
                    const { y } = projectPoint(lat, minLng);
                    return (
                      <line key={`lat-${lat}`} x1="0" y1={y} x2={MAP_WIDTH} y2={y} stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
                    );
                  })}
                  {gridLongitudes.map((lng) => {
                    const { x } = projectPoint(minLat, lng);
                    return (
                      <line key={`lng-${lng}`} x1={x} y1="0" x2={x} y2={MAP_HEIGHT} stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
                    );
                  })}
                  <line x1={hqPoint.x} y1="0" x2={hqPoint.x} y2={MAP_HEIGHT} stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />
                  <line x1="0" y1={hqPoint.y} x2={MAP_WIDTH} y2={hqPoint.y} stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 6" />
                  {cityData.map((city) => {
                    const point = projectPoint(city.lat, city.lng);
                    const region = getRegion(city);
                    const isHq = city.slug === "minnetonka-mn";
                    return (
                      <Link
                        key={city.slug}
                        to={`/service-areas/${city.slug}`}
                        data-testid={`area-map-dot-${city.slug}`}
                        aria-label={`IT support in ${city.name}, ${city.state}`}
                      >
                        <title>{city.name}</title>
                        {isHq && (
                          <circle cx={point.x} cy={point.y} r="17" fill="none" stroke={region.color} strokeOpacity="0.55" strokeWidth="2" />
                        )}
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r={isHq ? 11 : 6}
                          fill={region.color}
                          stroke={isHq ? "#ffffff" : "#16263d"}
                          strokeWidth={isHq ? 2.5 : 1.5}
                          className="cursor-pointer hover:opacity-70 transition-opacity"
                        />
                      </Link>
                    );
                  })}
                  <text
                    x={hqPoint.x + 22}
                    y={hqPoint.y + 5}
                    fill="#ffffff"
                    fontSize="17"
                    fontWeight="700"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Minnetonka HQ
                  </text>
                </svg>
              </div>
              <div className="border border-white/10 bg-white/5 p-6" data-testid="service-areas-map-legend">
                <h3
                  className="text-white font-bold text-lg mb-2"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Regions
                </h3>
                <p className="text-[#94a8be] text-sm leading-relaxed mb-5">
                  Central Metro cities sit within about 12 miles of our Minnetonka headquarters.
                  The other regions are grouped by direction from headquarters.
                </p>
                <ul className="space-y-3">
                  {groupedCities.map(({ region, cities }) => (
                    <li key={region.name}>
                      <a
                        href={`#region-${region.name.toLowerCase().replace(/\s+/g, "-")}`}
                        className="flex items-center gap-3 text-sm text-[#c0cfe0] hover:text-white transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block w-3.5 h-3.5 rounded-full shrink-0 border border-white/30"
                          style={{ backgroundColor: region.color }}
                        />
                        <span className="font-medium">{region.name}</span>
                        <span className="ml-auto text-[#94a8be]">
                          {cities.length} {cities.length === 1 ? "city" : "cities"}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* City Grid, grouped by region */}
        <section className="pb-24 lg:pb-32" aria-label="All service area cities">
          <div className="max-w-7xl mx-auto px-6">
            {groupedCities.map(({ region, cities }) => (
              <div
                key={region.name}
                id={`region-${region.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="mb-14 last:mb-0 scroll-mt-24"
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-6">
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block w-3.5 h-3.5 rounded-full shrink-0 border border-white/30"
                      style={{ backgroundColor: region.color }}
                    />
                    {region.name}
                  </h2>
                  <p className="text-sm text-[#94a8be]">
                    {cities.length} {cities.length === 1 ? "service area" : "service areas"}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cities.map((city) => (
                    <Link
                      key={city.slug}
                      to={`/service-areas/${city.slug}`}
                      data-testid={`area-card-${city.slug}`}
                      className="grid-border-card p-6 group hover:border-[#0077B3] transition-colors block"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-[#0077B3]" />
                        <span className="overline text-[#0077B3] text-[10px]">{city.state} {city.zip}</span>
                      </div>
                      <h3
                        className="text-white font-bold text-lg mb-2 group-hover:text-[#0077B3] transition-colors"
                        style={{ fontFamily: "Outfit, sans-serif" }}
                      >
                        IT Support in {city.name}
                      </h3>
                      <p className="text-[#94a8be] text-sm leading-relaxed mb-4 line-clamp-2">
                        {city.subhead}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {city.localIndustries.slice(0, 3).map((ind) => (
                          <span key={ind} className="text-[10px] text-[#0077B3] border border-white/10 px-2 py-0.5">
                            {ind}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-[#0077B3] text-sm font-medium group-hover:text-white transition-colors">
                        View {city.name} page <ArrowRight className="w-3 h-3" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}
