import { Mail, Phone } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { JsonLd } from "@/components/JsonLd";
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
            <h2>Live pricing always comes from the direct booking page.</h2>
          </div>
          <div className="prose">
            <p>
              Alpine Lodge is a fair-priced Davis basecamp, with rooms from $99 on select dates.
              Your exact rate depends on travel dates, room type, availability, season, and local
              events.
            </p>
            <p>
              For accurate pricing, check the live reservation page rather than cached search
              snippets or third-party summaries.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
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

      <section className="section">
        <div className="container">
          <StayEssentials />
          <div className="booking-note booking-note-spaced">
            <div>
              <h2>Check live room options before you commit.</h2>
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
        </div>
      </section>
    </>
  );
}
