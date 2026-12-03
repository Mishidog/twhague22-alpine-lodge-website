import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { JsonLd } from "@/components/JsonLd";
import { SectionIntro } from "@/components/SectionIntro";
import { canonicalUrl, pageMetadata, site, tripGuides } from "@/data/site";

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
    author: {
      "@type": "Organization",
      name: site.name
    },
    publisher: {
      "@type": "Organization",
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
          </aside>
          <article>
            {guide.days.map((day) => (
              <section key={day.label} className="day-block">
                <h2>{day.label}</h2>
                <ol>
                  {day.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            ))}
            <div className="inline-cta">
              <h2>Make Alpine Lodge your Davis room.</h2>
              <p>
                Book the room in Davis, then use the rest of the budget for the
                trip itself.
              </p>
              <BookingButton>Check Availability</BookingButton>
            </div>
          </article>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionIntro title="More Davis trip guides" />
          <div className="guide-grid guide-grid-three">
            {otherGuides.map((other) => (
              <Link
                href={`/trip-guides/${other.slug}`}
                key={other.slug}
                className="guide-card"
              >
                <Image
                  src={other.image}
                  alt={other.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 33vw"
                />
                <div>
                  <h3>{other.title}</h3>
                  <p>{other.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
