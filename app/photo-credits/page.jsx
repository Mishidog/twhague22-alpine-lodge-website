import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: "Photo Credits",
  description:
    "Photo sources and Creative Commons attribution for destination images used on the Alpine Lodge website.",
  path: "/photo-credits"
});

const credits = [
  {
    title: "Dolly Sods autumn road",
    creator: "Bold Frontiers",
    source: "https://www.flickr.com/photos/82955120@N05/22936253412",
    license: "Creative Commons Attribution 3.0 Unported",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/"
  },
  {
    title: "East Avenue in Thomas, West Virginia",
    creator: "Tim Kiser",
    source:
      "https://commons.wikimedia.org/wiki/File:Thomas_West_Virginia_East_Avenue.jpg",
    license: "Creative Commons Attribution-ShareAlike 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/"
  },
  {
    title: "White Grass Ski Touring Center",
    creator: "White Grass Ski Touring Center",
    source: "https://whitegrass.com/",
    license: "Used from the official experience provider website",
    licenseUrl: "https://whitegrass.com/"
  }
];

export default function PhotoCreditsPage() {
  return (
    <>
      <PageHero
        compact
        title="Photo credits & attribution"
        copy="External destination photographs used on the Alpine Lodge website are credited below with their original source and license."
        primary="Reserve Now"
        secondaryHref="/experiences"
        secondary="View Experiences"
      />
      <section className="section">
        <div className="container card-grid">
          {credits.map((credit) => (
            <article className="info-card photo-credit-card" key={credit.title}>
              <h2>{credit.title}</h2>
              <p>Photo by {credit.creator}.</p>
              <div className="photo-credit-links">
                <a
                  className="text-link"
                  href={credit.source}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Original Source</span>
                  <ExternalLink aria-hidden="true" size={16} />
                </a>
                <a
                  className="text-link"
                  href={credit.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{credit.license}</span>
                  <ExternalLink aria-hidden="true" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
