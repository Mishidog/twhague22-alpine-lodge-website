import { JsonLd } from "./JsonLd";
import { SITE_LAST_VERIFIED, SITE_LAST_VERIFIED_LABEL, canonicalUrl, site } from "@/data/site";

export function PageFreshness({ path, title }) {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    url: canonicalUrl(path),
    dateModified: SITE_LAST_VERIFIED,
    author: {
      "@type": "Organization",
      "@id": `${canonicalUrl()}/#hotel`,
      name: site.name
    },
    publisher: {
      "@type": "Organization",
      "@id": `${canonicalUrl()}/#hotel`,
      name: site.name
    }
  };

  return (
    <>
      <JsonLd data={webPageSchema} />
      <p className="freshness-note">
        Details verified by {site.name} ·{" "}
        <time dateTime={SITE_LAST_VERIFIED}>{SITE_LAST_VERIFIED_LABEL}</time>
      </p>
    </>
  );
}
