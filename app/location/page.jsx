import { Clock, MapPinned } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { ExternalLinkCard } from "@/components/ExternalLinkCard";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import {
  distances,
  formattedAddress,
  localNews,
  mapUrl,
  pageMetadata,
  partnerLinks
} from "@/data/site";

export const metadata = pageMetadata({
  title: "Where Is Alpine Lodge? Davis WV Map & Drive Times",
  description:
    "Stay at Alpine Lodge in Davis, WV, about 5 minutes from Blackwater Falls, 15 minutes from Canaan Valley, and 20 minutes from Timberline and White Grass.",
  path: "/location"
});

export default function LocationPage() {
  return (
    <>
      <PageHero
        title="Stay in central Davis, then choose the day from there."
        copy="Alpine Lodge sits at 850 Sawmill Lane in Davis, West Virginia — minutes from waterfalls, ski areas, trails, food, music, and scenic drives."
        image="/images/downtown-davis-wv.jpeg"
        alt="Downtown Davis, West Virginia near Alpine Lodge"
        primary="Reserve Your Room"
        secondaryHref="/experiences"
        secondary="Plan Experiences"
      />
      <section className="section">
        <div className="container location-panel">
          <div>
            <h2>{formattedAddress()}</h2>
            <p>
              Use Alpine Lodge as the Davis center point for Blackwater Falls,
              Canaan Valley, Timberline Mountain, White Grass, Thomas, and downtown Davis.
            </p>
            <div className="hero-actions">
              <BookingButton>Reserve Your Room</BookingButton>
              <a
                className="button button-secondary"
                href={mapUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Google Maps
              </a>
            </div>
          </div>
          <div className="distance-list">
            {distances.map((item) => (
              <div key={item.place} className="distance-row">
                <MapPinned aria-hidden="true" size={20} />
                <div>
                  <strong>{item.place}</strong>
                  <span>
                    <Clock aria-hidden="true" size={14} />
                    {item.time}
                  </span>
                  <p>{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            title="Confirm hours, tickets, and conditions with the official source."
            copy="Alpine Lodge helps frame the trip. Operators and park offices provide the current day-of details."
          />
          <div className="link-grid">
            {partnerLinks.map((link) => (
              <ExternalLinkCard
                key={link.href}
                href={link.href}
                label={link.type}
                name={link.name}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionIntro
            title="What Davis is talking about."
            copy={localNews.intro}
          />
          <div className="link-grid link-grid-two">
            {localNews.items.map((link) => (
              <ExternalLinkCard
                key={link.href}
                href={link.href}
                label={link.type}
                name={link.name}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
