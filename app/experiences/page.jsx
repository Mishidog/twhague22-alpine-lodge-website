import { ExperiencesBrowser } from "@/components/ExperiencesBrowser";
import { ExternalLinkCard } from "@/components/ExternalLinkCard";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import {
  authoritativeGovLinks,
  experiences,
  pageMetadata,
  partnerLinks
} from "@/data/site";

export const metadata = pageMetadata({
  title: "Things To Do Near Davis WV",
  description:
    "Explore Blackwater Falls, Canaan Valley, Timberline Mountain, White Grass, Dolly Sods, Thomas, hiking, skiing, pet-friendly trips, and low-cost Davis-area days from Alpine Lodge.",
  path: "/experiences"
});

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        title="Things to do near Davis, WV when the room is not the whole trip."
        copy="Use Alpine Lodge as your Davis base for waterfalls, ski areas, trails, food, music, scenic drives, and pet-friendly mountain weekends."
        image="/images/blackwater-falls.jpg"
        alt="Blackwater Falls near Alpine Lodge in Davis, WV"
        primary="Reserve Your Room"
        secondaryHref="/trip-guides"
        secondary="View Trip Guides"
      />
      <section className="section">
        <div className="container">
          <SectionIntro
            id="choose-the-trip-first"
            title="Choose the trip first. Book the room around it."
            copy="Filter by distance or season to compare drive time, likely cost, official operator links, and why Davis works as the base."
          />
          <ExperiencesBrowser items={experiences} />
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            id="official-operator-links"
            title="Check changing details with official operators before you go."
            copy="Hours, prices, tickets, road access, trail conditions, and weather can change. Use these official links for current day-of info."
          />
          <div className="link-grid">
            {partnerLinks.map((item) => (
              <ExternalLinkCard
                key={item.href}
                href={item.href}
                label={item.type}
                name={item.name}
              />
            ))}
          </div>

          <div className="gov-links-subblock">
            <h3 id="official-weather-forest-roads">Official .gov weather, road &amp; forest advisories</h3>
            <div className="link-grid">
              {authoritativeGovLinks.map((item) => (
                <ExternalLinkCard
                  key={item.href}
                  href={item.href}
                  label={item.type}
                  name={item.name}
                />
              ))}
            </div>
          </div>
          <PageFreshness path="/experiences" title="Things To Do Near Davis WV | Alpine Lodge" />
        </div>
      </section>
    </>
  );
}
