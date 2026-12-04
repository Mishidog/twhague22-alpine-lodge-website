import { notFound } from "next/navigation";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { ExperienceCard } from "@/components/ExperienceCard";
import { JsonLd } from "@/components/JsonLd";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import {
  authoritativeGovLinks,
  canonicalUrl,
  experiences,
  pageMetadata
} from "@/data/site";

export function generateStaticParams() {
  return experiences.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = experiences.find((experience) => experience.slug === slug);
  if (!item) return {};
  return pageMetadata({
    title: item.seoTitle,
    description: item.description,
    path: `/experiences/${item.slug}`,
    openGraph: {
      title: item.seoTitle,
      description: item.description,
      images: [{ url: item.image }]
    }
  });
}

function getRelatedExperiences(current) {
  const currentTags = new Set(current.bestFor || []);
  return experiences
    .filter((exp) => exp.slug !== current.slug)
    .map((exp) => {
      const overlap = (exp.bestFor || []).filter((tag) => currentTags.has(tag)).length;
      const seasonBonus = exp.seasonTag === current.seasonTag ? 1 : 0;
      const proxBonus = exp.proximity === current.proximity ? 0.5 : 0;
      return { exp, score: overlap * 2 + seasonBonus + proxBonus };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((entry) => entry.exp);
}

export default async function ExperienceDetailPage({ params }) {
  const { slug } = await params;
  const item = experiences.find((experience) => experience.slug === slug);
  if (!item) notFound();

  const related = getRelatedExperiences(item);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: item.title,
    description: item.description,
    touristType: item.bestFor,
    url: canonicalUrl(`/experiences/${item.slug}`),
    image: canonicalUrl(item.image)
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        breadcrumb={[
          { label: "Experiences", href: "/experiences" },
          { label: item.title }
        ]}
        title={item.heroTitle || item.title}
        copy={item.description}
        image={item.image}
        alt={item.alt}
        primary="Reserve Your Room"
        secondaryHref="/trip-planner"
        secondary="Ask The Planner"
      />
      <section className="section">
        <div className="container detail-layout">
          <article className="detail-article">
            <h2 id="why-davis-works">Why Davis works as your base</h2>
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h2 id="before-you-go">Before you go: tips &amp; caveats</h2>
            <ul className="check-list">
              {item.tips.map((tip) => (
                <li key={tip}>
                  <CheckCircle2 aria-hidden="true" size={18} />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <h2 id="official-conditions-planning">Official weather, road &amp; trail advisories</h2>
            <p>
              Mountain weather and access change rapidly across Tucker County. Confirm live
              conditions via{" "}
              <a
                href={authoritativeGovLinks[1].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                National Weather Service (weather.gov)
              </a>
              ,{" "}
              <a
                href={authoritativeGovLinks[0].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                USDA Forest Service (fs.usda.gov)
              </a>
              , and{" "}
              <a
                href={authoritativeGovLinks[2].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                West Virginia 511
              </a>{" "}
              before heading out.
            </p>
            <PageFreshness path={`/experiences/${item.slug}`} title={item.seoTitle} />
          </article>
          <aside className="detail-aside">
            <div className="fact-box">
              <span>Distance</span>
              <strong>{item.distance}</strong>
            </div>
            <div className="fact-box">
              <span>Cost level</span>
              <strong>{item.budget}</strong>
            </div>
            <div className="fact-box">
              <span>Best season</span>
              <strong>{item.season}</strong>
            </div>
            <div className="fact-box">
              <span>Good for</span>
              <strong>{item.bestFor.join(", ")}</strong>
            </div>
            <BookingButton>Reserve Your Room</BookingButton>
            <a
              className="button button-secondary"
              href={item.officialLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Official Details</span>
              <ExternalLink aria-hidden="true" size={16} />
            </a>
          </aside>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            id="more-ways-to-use-davis-base"
            title="More ways to use Alpine Lodge as your Davis base."
          />
          <div className="card-grid">
            {related.map((experience) => (
              <ExperienceCard key={experience.slug} item={experience} compact />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
