import { Phone, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import Breadcrumbs from "../../components/Breadcrumbs";
import { useAssessmentCompleted } from "../../lib/assessmentCompletion";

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

function getRegion(city, distanceMiles) {
  if (distanceMiles <= 12) return REGIONS[0];
  if (city.lat >= HQ.lat) return city.lng >= HQ.lng ? REGIONS[2] : REGIONS[1];
  return city.lng >= HQ.lng ? REGIONS[4] : REGIONS[3];
}

export default function CityHero({ city }) {
  // The city form button only renders after the
  // visitor has completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();
  const hasCoordinates = Number.isFinite(city.lat) && Number.isFinite(city.lng);
  const distanceMiles = hasCoordinates ? haversineMiles(city.lat, city.lng) : null;
  const region = hasCoordinates ? getRegion(city, distanceMiles) : REGIONS[0];
  const isHq = city.slug === "minnetonka-mn";
  const topIndustries = (city.localIndustries || []).slice(0, 3);
  return (
    <section
      data-testid="city-hero"
      aria-label={`IT support services in ${city.name}, Minnesota`}
      className="py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumbs items={[{ label: "Service Areas", to: "/service-areas" }, { label: `IT Support in ${city.name}` }]} />
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-4 h-4 text-[#0077B3]" />
          <p className="overline text-[#0077B3]">{city.name}, {city.state} {city.zip}</p>
        </div>
        <h1
          data-testid="city-headline"
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white mb-6"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {city.headline}
        </h1>
        <p data-testid="city-subhead" className="text-base md:text-lg text-[#c0cfe0] leading-relaxed max-w-3xl mb-6">
          {city.subhead}
        </p>
        <div
          data-testid="city-identity-strip"
          className="bg-white/5 border border-white/10 px-6 py-5 mb-10 max-w-4xl"
          style={{ borderLeft: `4px solid ${region.color}` }}
        >
          <p
            className="overline text-[10px] mb-4"
            style={{ color: region.color }}
            data-testid="city-region"
          >
            {region.name}
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#94a8be] mb-1">Population</dt>
              <dd
                className="text-2xl font-extrabold text-white"
                style={{ fontFamily: "Outfit, sans-serif" }}
                data-testid="city-population"
              >
                {city.population}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#94a8be] mb-1">
                {isHq ? "Our headquarters city" : "miles from our Minnetonka HQ"}
              </dt>
              <dd
                className="text-2xl font-extrabold text-white"
                style={{ fontFamily: "Outfit, sans-serif" }}
                data-testid="city-distance-from-hq"
              >
                {isHq ? "Home base" : distanceMiles !== null ? `About ${distanceMiles.toFixed(1)}` : "Minnetonka HQ"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-[#94a8be] mb-2">Top local industries</dt>
              <dd data-testid="city-top-industries">
                <ul className="flex flex-wrap gap-1.5">
                  {topIndustries.map((industry) => (
                    <li
                      key={industry}
                      className="text-[11px] text-[#c0cfe0] border border-white/10 px-2 py-1"
                    >
                      {industry}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/business-technology-assessment#start" data-testid="city-hero-assessment-cta">
            <Button className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-sm font-bold text-base px-8 h-12 whitespace-normal h-auto min-h-12 max-w-full text-center">
              Start Your Free {city.name} Business Technology Assessment <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
          {completed && (
            <Button
              data-testid="city-hero-cta"
              onClick={() => document.getElementById("city-form")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white text-[#1e6bb8] hover:bg-white/90 rounded-sm font-bold text-base px-8 h-12"
            >
              {city.ctaText}
            </Button>
          )}
          <a href="tel:9529417333" className="flex items-center gap-2 text-[#94a8be] hover:text-white transition-colors text-sm h-12 px-4">
            <Phone className="w-4 h-4" /> Or call (952) 941-7333
          </a>
        </div>
      </div>
    </section>
  );
}
