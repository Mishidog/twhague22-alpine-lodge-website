import { Clock, MapPinned } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { ExternalLinkCard } from "@/components/ExternalLinkCard";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import {
  authoritativeGovLinks,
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

const driveTableRows = [
  {
    destination: "Blackwater Bikes",
    time: "Across the street",
    route: "Walkable from 850 Sawmill Lane",
    caveat: "Bike rentals, repairs, and current trail mud/blowdown conditions"
  },
  {
    destination: "Driftland Ski Shop",
    time: "~1/8 mile",
    route: "In Davis near Sawmill Lane",
    caveat: "Closest ski/board rental stop before heading toward Canaan Valley"
  },
  {
    destination: "Downtown Davis",
    time: "~2 minutes",
    route: "Local town streets",
    caveat: "Dining, coffee, and breweries; check seasonal small-town hours"
  },
  {
    destination: "Blackwater Falls State Park",
    time: "~5 minutes",
    route: "Blackwater Falls Rd",
    caveat: "Arrive early or late for easier parking; cooler temps near the falls"
  },
  {
    destination: "Thomas, WV & The Purple Fiddle",
    time: "~10 minutes",
    route: "WV-32 North",
    caveat: "Check venue calendars ahead for evening shows and gallery hours"
  },
  {
    destination: "Canaan Valley Resort & Wildlife Refuge",
    time: "~15 minutes",
    route: "WV-32 South",
    caveat: "Allow extra winter travel time during snow squalls on WV-32"
  },
  {
    destination: "Timberline Mountain & White Grass",
    time: "~20 minutes (~10 miles)",
    route: "WV-32 South into Canaan Valley",
    caveat: "Winter tires recommended in snow; check WV 511 and mountain reports"
  },
  {
    destination: "Dolly Sods Wilderness",
    time: "Varies by trailhead",
    route: "Forest Service access roads",
    caveat: "Thin cell service and winter road closures—verify USDA Forest Service status"
  }
];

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
            <h2 id="alpine-lodge-address">{formattedAddress()}</h2>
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
            id="davis-drive-times-table"
            title="Drive times, routes, and seasonal road caveats from 850 Sawmill Lane."
            copy="Practical high-elevation travel notes so you are not caught off guard by mountain weather, parking windows, or backcountry cell coverage."
          />
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Destination</th>
                  <th scope="col">Typical Time / Distance</th>
                  <th scope="col">Primary Access</th>
                  <th scope="col">Seasonal &amp; Planning Caveat</th>
                </tr>
              </thead>
              <tbody>
                {driveTableRows.map((row) => (
                  <tr key={row.destination}>
                    <th scope="row">{row.destination}</th>
                    <td>{row.time}</td>
                    <td>{row.route}</td>
                    <td>{row.caveat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            id="official-gov-road-weather"
            title="Official weather, highway, and National Forest advisories."
            copy="Tucker County sits above 3,000 feet. Check these official .gov and state agencies for live road conditions, snow advisories, and forest trail closures before driving."
          />
          <div className="link-grid">
            {authoritativeGovLinks.map((link) => (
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

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            id="useful-local-links"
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
            id="local-news-davis"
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
          <PageFreshness path="/location" title="Where Is Alpine Lodge? Davis WV Map & Drive Times" />
        </div>
      </section>
    </>
  );
}
