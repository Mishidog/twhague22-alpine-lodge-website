import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ChevronRight } from "lucide-react";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { JsonLd } from "@/components/JsonLd";
import { PageFreshness } from "@/components/PageFreshness";
import {
  SITE_LAST_VERIFIED,
  authoritativeGovLinks,
  canonicalUrl,
  pageMetadata,
  site,
  slugifyHeading,
  tripGuides
} from "@/data/site";

export function generateStaticParams() {
  return tripGuides.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = tripGuides.find((item) => item.slug === slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.seoTitle,
    description: guide.description,
    path: `/trip-guides/${guide.slug}`,
    openGraph: {
      title: guide.seoTitle,
      description: guide.description,
      images: [{ url: guide.image }]
    }
  });
}

export default async function TripGuideDetailPage({ params }) {
  const { slug } = await params;
  const guide = tripGuides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const otherGuides = tripGuides.filter((item) => item.slug !== guide.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: canonicalUrl(guide.image),
    url: canonicalUrl(`/trip-guides/${guide.slug}`),
    datePublished: "2026-07-10",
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
      <JsonLd data={jsonLd} />
      <section className="guide-hero">
        <div className="guide-hero-image">
          <Image src={guide.image} alt={guide.alt} fill sizes="100vw" priority />
        </div>
        <div className="guide-hero-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <span className="breadcrumb-item">
              <Link href="/trip-guides">Trip Guides</Link>
            </span>
            <span className="breadcrumb-item">
              <ChevronRight aria-hidden="true" size={14} />
              <span aria-current="page">{guide.title}</span>
            </span>
          </nav>
          <h1>{guide.title}</h1>
          <p>{guide.description}</p>
          <div className="hero-actions">
            <BookingButton>Reserve Alpine Lodge</BookingButton>
            <SecondaryLink href="/trip-guides">All Trip Guides</SecondaryLink>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container guide-detail">
          <aside>
            <p className="guide-aside-label">Best for</p>
            <p className="guide-audience">{guide.audience}</p>
            <div className="guide-aside-links">
              <p className="guide-aside-label">Official conditions</p>
              <ul>
                {authoritativeGovLinks.map((gov) => (
                  <li key={gov.href}>
                    <a href={gov.href} target="_blank" rel="noopener noreferrer">
                      {gov.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <article>
            {guide.tableRows && guide.tableRows.length > 0 && (
              <section className="day-block">
                <h2 id={slugifyHeading(guide.tableTitle)}>{guide.tableTitle}</h2>
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {guide.tableColumns.map((col) => (
                          <th scope="col" key={col}>
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guide.tableRows.map((row) => (
                        <tr key={row[0]}>
                          <th scope="row">{row[0]}</th>
                          {row.slice(1).map((cell, idx) => (
                            <td key={`${row[0]}-${idx}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {guide.days.map((day) => (
              <section key={day.label} className="day-block">
                <h2 id={slugifyHeading(day.label)}>{day.label}</h2>
                <ol>
                  {day.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            ))}

            {guide.caveats && guide.caveats.length > 0 && (
              <section className="day-block caveat-block">
                <h2 id={slugifyHeading(guide.caveatsTitle)}>{guide.caveatsTitle}</h2>
                <ul className="check-list check-list-caveat">
                  {guide.caveats.map((caveat) => (
                    <li key={caveat}>
                      <AlertTriangle aria-hidden="true" size={18} />
                      <span>{caveat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="inline-cta">
              <h2 id="book-your-davis-base">Make Alpine Lodge your Davis room.</h2>
              <p>
                Book the room in Davis, then use the rest of the budget for the
                trip itself.
              </p>
              <BookingButton>Check Availability</BookingButton>
            </div>
            <PageFreshness path={`/trip-guides/${guide.slug}`} title={guide.title} />
          </article>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <h2 id="more-davis-trip-guides" className="compact-related-heading">
            Other Davis trip guides
          </h2>
          <div className="related-guide-links">
            {otherGuides.map((other) => (
              <Link
                href={`/trip-guides/${other.slug}`}
                key={other.slug}
                className="related-guide-pill"
              >
                <span>{other.title}</span>
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
