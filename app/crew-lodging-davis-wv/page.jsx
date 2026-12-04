import { CheckCircle2 } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { CrewInquiryForm } from "@/components/CrewInquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionIntro } from "@/components/SectionIntro";
import { StayEssentials } from "@/components/StayEssentials";
import { guestQuotes, pageMetadata, phoneTelHref, site } from "@/data/site";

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

const crewSpecRows = [
  {
    item: "Room layouts",
    detail: "King, Two-Queen, and Three-Bed Group rooms (solo or shared setups)"
  },
  {
    item: "In-room basics",
    detail: "Private bathroom, refrigerator, flat-screen TV with DirecTV, free Wi-Fi, irons/ironing boards"
  },
  {
    item: "On-site property utilities",
    detail: "Laundry machines, ice machine, and coffee makers available at the front desk"
  },
  {
    item: "Job-site proximity",
    detail: "Central Davis (~2 min to town dining, ~10 min to Thomas, ~15 min to Canaan Valley)"
  },
  {
    item: "Work-truck parking & late shifts",
    detail: "Office hours are 3:00pm–8:00pm; call 304-259-5245 ahead to confirm vehicle/trailer parking and late check-in"
  },
  {
    item: "Multi-room & extended stays",
    detail: "Public rooms start from $99 on select dates; call or submit the inquiry form below for group booking options"
  }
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
    question: "How do we handle late arrivals after 8:00pm or work-truck parking?",
    answer:
      "Because the front office operates from 3:00pm to 8:00pm, call 304-259-5245 ahead of arrival so the lodge can coordinate after-hours check-in and advise on parking for work trucks or trailers."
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
            <h2 id="working-near-davis-tucker-county">
              Working near Davis, Thomas, Canaan Valley, or Tucker County?
            </h2>
          </div>
          <div className="prose">
            <p>
              Alpine Lodge at 850 Sawmill Lane gives crews a straightforward place to stay
              between workdays. Choose from King, Two-Queen, and Three-Bed room layouts
              depending on whether crew members are solo or sharing rooms.
            </p>
            <p>
              Public room rates start at $99 on select dates. Current rates, room types,
              and multi-room group options depend on your dates and stay length—call{" "}
              <a href={phoneTelHref()}>{site.phone}</a> (office 3:00pm–8:00pm) or draft a
              request below.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            id="crew-stay-specs-table"
            title="Crew & multi-room stay specifications."
            copy="Key logistics project managers and foremen check before booking Tucker County work rooms."
          />
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Work-Stay Requirement</th>
                  <th scope="col">Alpine Lodge Details</th>
                </tr>
              </thead>
              <tbody>
                {crewSpecRows.map((row) => (
                  <tr key={row.item}>
                    <th scope="row">{row.item}</th>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="crew-amenities-subblock">
            <h3 id="work-stay-basics">Included work-stay basics</h3>
            <div className="amenity-grid">
              {crewAmenities.map((amenity) => (
                <div className="amenity-item" key={amenity}>
                  <CheckCircle2 aria-hidden="true" size={19} />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="crew-inquiry">
        <div className="container">
          <CrewInquiryForm heading="Booking several rooms for a crew?" />
          <div className="contact-essentials-wrap">
            <StayEssentials id="crew-stay-essentials" title="Check-in, office hours & arrival details" />
          </div>
        </div>
      </section>

      {workStayQuote && (
        <section className="section section-muted">
          <div className="container">
            <SectionIntro
              id="crew-traveler-review"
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
            <h2 id="crew-stay-faq">Clear answers for the person booking the rooms.</h2>
            <p>
              Confirm current dates, rates, policies, parking, and room availability before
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
        <div className="container">
          <PageFreshness path="/crew-lodging-davis-wv" title="Crew & Extended-Stay Lodging in Davis WV" />
        </div>
      </section>
    </>
  );
}
