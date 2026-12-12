import Footer from "../sections/Footer";

// One shared footer for every page, replacing the 25 copy-pasted footers the
// December 2026 UX audit found. Homepage anchor links use /#hash so they work
// from inner pages too.
export default function SiteFooter() {
  return <Footer />;
}
