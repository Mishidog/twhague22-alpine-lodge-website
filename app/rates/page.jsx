import { Mail, Phone } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { JsonLd } from "@/components/JsonLd";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { StayEssentials } from "@/components/StayEssentials";
import { rateKnowledge } from "@/data/knowledgeCatalog.mjs";
import { pageMetadata, phoneTelHref, site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Davis WV Hotel Rates from $99 | Book Direct",
  description:
    "Alpine Lodge rooms from $99 on select dates in Davis, WV. Check current room rates, availability, pet-friendly options, and direct booking details.",
  path: "/rates"
});

const lodgingComparisonRows = [
  {
    option: "Alpine Lodge (Davis in-town basecamp)",
    location: "850 Sawmill Lane, Davis (~2 min to town, ~5 min to Blackwater Falls)",
    pricingStyle: "Rooms from $99 on select off-peak dates; live direct rates online",
    tradeoffs: "No on-site breakfast/dining; office hours 3pm–8pm; clean room + fridge/Wi-Fi/laundry",
    bestFor: "Value-minded outdoor travelers, bike/ski weekends, pet road trips, work crews"
  },
  {
    option: "State Park Lodge & Cabins (Blackwater Falls)",
    location: "Inside Blackwater Falls State Park (~5 min from Davis)",
    pricingStyle: "State park lodge & multi-bedroom cabin pricing; high seasonal demand",
    tradeoffs: "Park-centered setting; requires driving into town for Davis/Thomas dining & shops",
    bestFor: "Travelers prioritizing inside-the-park canyon views or full cabin kitchens"
  },
  {
    option: "Canaan Valley Resorts & Ski Condos",
    location: "Canaan Valley (~15–20 min south of Davis on WV-32)",
    pricingStyle: "Resort room and condo rates; often includes resort/cleaning fees",
    tradeoffs: "Closer to ski lifts, farther from Thomas music/galleries and downtown Davis",
    bestFor: "Travelers wanting full-service resort amenities, on-site dining, or slopeside access"
  }
];

export default function RatesPage() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I check current Alpine Lodge rates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use the direct booking link to see current Alpine Lodge room rates, room types, and availability for your selected dates."
        }
      },
      {
        "@type": "Question",
        name: "Are Alpine Lodge rooms available from $99?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alpine Lodge advertises rooms from $99 on select dates. Rates vary by date, availability, season, room type, and booking details, so guests should confirm current pricing through the booking page."
        }
      },
      {
        "@type": "Question",
        name: "How do I check pet-friendly room availability?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Guests should book the correct pet-friendly room type or contact Alpine Lodge before arrival because designated pet-friendly rooms can be limited."
        }
      }
    ]
  };

  return (
    <>
      <JsonLd data={faqJson} />
      <PageHero
        compact
        title="Rooms from $99 on select dates, with live rates before you reserve."
        copy="Rates shift by date, room type, season, and local demand. Use direct booking for current Alpine Lodge pricing."
        primary="Check Live Rates"
        secondaryHref="/rooms"
        secondary="Compare Rooms"
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2 id="how-alpine-lodge-rates-work">
              Live pricing always comes from the direct booking page.
            </h2>
          </div>
          <div className="prose">
            <p>
              Alpine Lodge in Davis, WV offers King, Two-Queen, and Three-Bed guest rooms
              starting from $99 per night on select off-peak dates, with live nightly pricing
              published directly on the lodge&apos;s reservation page. Nightly rates vary by bed
              configuration, designated pet-friendly room selection, and Tucker County peak
              seasons—especially winter ski weekends (Timberline Mountain and White Grass),
              October fall foliage, and holiday periods.
            </p>
            <p>
              Standard reservations carry a 24-hour cancellation window (excluding holiday
              weekends), and multi-room group or crew inquiries can be arranged by phone at{" "}
              <a href={phoneTelHref()}>{site.phone}</a> during 3:00pm–8:00pm office hours.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            id="davis-lodging-comparison"
            title="Comparing Alpine Lodge vs. state park lodges and valley resorts."
            copy="Where a practical Davis basecamp wins—and when a full-service park lodge or ski resort fits better."
          />
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Lodging Style</th>
                  <th scope="col">Location Context</th>
                  <th scope="col">Pricing Approach</th>
                  <th scope="col">Key Trade-Offs</th>
                  <th scope="col">Best Fit</th>
                </tr>
              </thead>
              <tbody>
                {lodgingComparisonRows.map((row) => (
                  <tr key={row.option}>
                    <th scope="row">{row.option}</th>
                    <td>{row.location}</td>
                    <td>{row.pricingStyle}</td>
                    <td>{row.tradeoffs}</td>
                    <td>{row.bestFor}</td>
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
            id="what-changes-the-nightly-rate"
            title="What changes the nightly rate."
            copy="These are the factors that move pricing up or down across the year."
          />
          <div className="drivers-grid">
            {rateKnowledge[0].drivers.map((driver) => (
              <div key={driver} className="amenity-item">
                <span>{driver}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <StayEssentials id="rates-stay-essentials" />
          <div className="booking-note booking-note-spaced">
            <div>
              <h2 id="check-live-room-options">Check live room options before you commit.</h2>
              <p>
                The direct booking page shows exact availability and rates for your dates.
                For pet-friendly rooms, multi-room group rates, or late arrival questions,
                contact the front desk directly.
              </p>
              <div className="inline-contact-actions">
                <a className="text-link" href={phoneTelHref()}>
                  <Phone aria-hidden="true" size={16} />
                  {site.phone}
                </a>
                <a className="text-link" href={`mailto:${site.email}`}>
                  <Mail aria-hidden="true" size={16} />
                  {site.email}
                </a>
              </div>
            </div>
            <BookingButton>Check Live Rates</BookingButton>
          </div>
          <PageFreshness path="/rates" title="Davis WV Hotel Rates from $99 | Alpine Lodge" />
        </div>
      </section>
    </>
  );
}
