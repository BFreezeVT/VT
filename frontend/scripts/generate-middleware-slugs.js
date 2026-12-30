// Regenerate the dynamic-route slug sets in frontend/middleware.js from the
// repository sources (the same sources prerender.js uses). Run it whenever
// a blog post, city, industry or service slug is added, removed or renamed,
// or a legacy redirect is added to vercel.json, so the middleware does not
// 404 a valid new page or let a removed slug through.
//
// Usage: node scripts/generate-middleware-slugs.js
// It rewrites only the block between the GENERATED SLUG SETS markers in
// frontend/middleware.js and leaves the rest of that file untouched.

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..", "..");
const FRONTEND = path.join(__dirname, "..");
const SRC_DATA = path.join(FRONTEND, "src", "data");
const BACKEND = path.join(ROOT, "backend");

function extractSlugs(fileName) {
  const content = fs.readFileSync(path.join(SRC_DATA, fileName), "utf8");
  return [...content.matchAll(/^\s+slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
}

function getBlogSlugs() {
  const slugs = new Set();
  for (const fileName of ["blog_data.py", "server.py"]) {
    const content = fs.readFileSync(path.join(BACKEND, fileName), "utf8");
    for (const m of content.matchAll(/"slug":\s*"([^"]+)"/g)) {
      slugs.add(m[1]);
    }
  }
  return [...slugs].sort();
}

function getLegacyRedirects() {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  return (vercel.redirects || [])
    .filter((r) => typeof r.source === "string" && typeof r.destination === "string")
    .sort((a, b) => a.source.localeCompare(b.source));
}

function getLegacyRedirectSlugs(prefix) {
  return getLegacyRedirects()
    .filter((r) => r.source.startsWith(prefix))
    .map((r) => r.source.slice(prefix.length))
    .sort();
}

function redirectLiteral(redirects) {
  const lines = redirects.map((r) => `  ${JSON.stringify(r.source)}: ${JSON.stringify(r.destination)},`);
  return `const LEGACY_REDIRECTS = {\n${lines.join("\n")}\n};`;
}

function setLiteral(name, values) {
  const lines = values.map((v) => `  ${JSON.stringify(v)},`);
  return `const ${name} = new Set([\n${lines.join("\n")}\n]);`;
}

function main() {
  const cities = extractSlugs("cityData.js");
  const industries = extractSlugs("industryData.js");
  const services = extractSlugs("coreServicesData.js");
  const blog = getBlogSlugs();
  const answers = extractSlugs("answerPagesData.js");
  const legacyCities = getLegacyRedirectSlugs("/service-areas/");
  const legacyBlog = getLegacyRedirectSlugs("/resources/");

  // Legacy redirect sources stay in the slug sets as a fallback, and the
  // full redirect map below is generated from vercel.json so middleware
  // returns the 308 itself. Relying on platform ordering let aliases such
  // as /service-areas/minnetonka-it-services-support render full duplicate
  // city content instead of redirecting to the canonical city page.
  const citySlugs = [...new Set([...cities, ...legacyCities])].sort();
  const blogSlugs = [...new Set([...blog, ...legacyBlog])].sort();

  const block = [
    "// BEGIN GENERATED SLUG SETS (do not edit by hand; run node scripts/generate-middleware-slugs.js)",
    "// Valid slugs under the dynamic-route prefixes. A slug not in the set",
    "// for its prefix gets a genuine 404 instead of the homepage snapshot.",
    setLiteral("CITY_SLUGS", citySlugs),
    "",
    setLiteral("INDUSTRY_SLUGS", industries),
    "",
    setLiteral("SERVICE_SLUGS", services),
    "",
    setLiteral("BLOG_SLUGS", blogSlugs),
    "",
    setLiteral("ANSWER_SLUGS", answers),
    "",
    redirectLiteral(getLegacyRedirects()),
    "// END GENERATED SLUG SETS",
  ].join("\n");

  const mwPath = path.join(FRONTEND, "middleware.js");
  const mw = fs.readFileSync(mwPath, "utf8");
  const start = mw.indexOf("// BEGIN GENERATED SLUG SETS");
  const end = mw.indexOf("// END GENERATED SLUG SETS");
  if (start === -1 || end === -1) {
    throw new Error("middleware.js is missing the GENERATED SLUG SETS markers");
  }
  const endLine = mw.indexOf("\n", end);
  const updated = mw.slice(0, start) + block + mw.slice(endLine);
  fs.writeFileSync(mwPath, updated);
  console.log(
    `middleware.js slug sets and ${getLegacyRedirects().length} legacy redirects regenerated: ${citySlugs.length} city (${cities.length} current + ${legacyCities.length} legacy), ${industries.length} industry, ${services.length} service, ${blogSlugs.length} blog (${blog.length} current + ${legacyBlog.length} legacy), ${answers.length} answer.`
  );
}

main();
