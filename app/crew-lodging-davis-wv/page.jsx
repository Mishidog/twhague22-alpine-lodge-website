import { CheckCircle2 } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { CrewInquiryForm } from "@/components/CrewInquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionIntro } from "@/components/SectionIntro";
import { StayEssentials } from "@/components/StayEssentials";
import { guestQuotes, pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: "Crew & Extended-Stay Lodging in Davis WV",
  description:
    "Practical Davis, WV lodging for contractors, crews, and traveling workers, with Wi-Fi, refrigerators, laundry machines, ice, and group booking options.",
  path: "/crew-lodging-davis-wv"
});

const crewAmenities = [
  "Free Wi-Fi",
  "In-room refrigerator",
  "Private bathroom",
  "Laundry machines",
  "Ice machine",
  "Irons and ironing boards",
  "Flat-screen TV and DirecTV",
  "Group booking options by phone"
];

const crewFaqs = [
  {
    question: "Does Alpine Lodge accommodate contractors and work crews?",
    answer:
      "Yes. Contractors, crews, and traveling workers can call Alpine Lodge (304-259-5245, office hours 3pm–8pm) or send an inquiry with work dates and room count to discuss group booking options."
  },
  {
    question: "What room amenities are useful for a longer work stay?",
    answer:
      "Rooms include free Wi-Fi, a refrigerator, private bathroom, flat-screen TV, and DirecTV. The property also has laundry machines, an ice machine, and irons and ironing boards."
  },
  {
    question: "Are special group rates available for crews?",
    answer:
      "Group booking options are available. Call or email Alpine Lodge with the work dates, number of rooms, and expected length of stay to discuss current options."
  },
  {
    question: "How do I check current rates and availability?",
    answer:
      "Use the direct booking page for live public rates and single-room availability, or reach the lodge directly to coordinate a multi-room crew stay."
  }
];

export default function CrewLodgingPage() {
  const workStayQuote = guestQuotes.find((quote) => quote.segment === "work");
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: crewFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <JsonLd data={faqJson} />
      <PageHero
        title="Crew rooms in Davis without the housing headache."
        copy="A practical base for contractors, project teams, and traveling workers who need Wi-Fi, fridges, laundry, and straightforward multi-room booking."
        image="/images/alpine-lodge-two-queen-room.jpg"
        alt="Two-queen guest room at Alpine Lodge for crews working near Davis, West Virginia"
        primary="Check Live Availability"
        secondaryHref="#crew-inquiry"
        secondary="Request Crew Rooms"
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2>Working near Davis, Thomas, Canaan Valley, or Tucker County?</h2>
          </div>
          <div className="prose">
            <p>
              Alpine Lodge gives crews a straightforward place to stay between
              workdays. Choose from King, Two-Queen, and Three-Bed room layouts
              depending on whether crew members are solo or sharing rooms.
            </p>
            <p>
              Public room rates start at $99 on select dates. Current rates, room types,
              and multi-room options depend on your dates and stay length.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            title="The work-stay basics are already here."
            copy="A private room, a place to keep food and drinks cold, and simple property amenities for resetting after the shift."
          />
          <div className="amenity-grid">
            {crewAmenities.map((amenity) => (
              <div className="amenity-item" key={amenity}>
                <CheckCircle2 aria-hidden="true" size={19} />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="crew-inquiry">
        <div className="container">
          <CrewInquiryForm heading="Booking several rooms for a crew?" />
          <div className="contact-essentials-wrap">
            <StayEssentials title="Check-in, office hours & arrival details" />
          </div>
        </div>
      </section>

      {workStayQuote && (
        <section className="section section-muted">
          <div className="container">
            <SectionIntro
              title="A 5/5 Google review from a multi-week work traveler."
              copy="From a business traveler who planned a two-week work stay at Alpine Lodge."
            />
            <div className="review-grid review-grid-single">
              <ReviewCard quote={workStayQuote} />
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container faq-teaser">
          <div>
            <h2>Clear answers for the person booking the rooms.</h2>
            <p>
              Confirm current dates, rates, policies, and room availability before
              committing a crew to the stay.
            </p>
            <div className="hero-actions">
              <BookingButton>Check Live Rates</BookingButton>
            </div>
          </div>
          <div className="compact-faq">
            <FaqAccordion items={crewFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
