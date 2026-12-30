export function buildBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.veracitytechmn.com/" },
      { "@type": "ListItem", position: 2, name: "Careers", item: "https://www.veracitytechmn.com/careers" },
    ],
  };
}

export function buildWebPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Careers | Veracity Technologies",
    description:
      "Build your career at Veracity Technologies, an MSP in Minnetonka, MN, with SOC 2 controls. Named to the CRN 2026 Managed Service Provider 500 and the 2026 MSP 501. Competitive compensation, career advancement, and an exceptional work atmosphere for Twin Cities technology professionals.",
    url: "https://www.veracitytechmn.com/careers",
  };
}
