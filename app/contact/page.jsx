import { Mail, MapPin, Phone } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { CrewInquiryForm } from "@/components/CrewInquiryForm";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { StayEssentials } from "@/components/StayEssentials";
import { formattedAddress, mapUrl, pageMetadata, phoneTelHref, site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Contact Alpine Lodge, Davis WV | 304-259-5245 & Directions",
  description:
    "Contact Alpine Lodge in Davis, WV. Find the address, phone, office hours (3pm–8pm), email, direct booking link, and directions near Blackwater Falls and Canaan Valley.",
  path: "/contact"
});

export default function ContactPage() {
  const mapHref = mapUrl();

  return (
    <>
      <PageHero
        compact
        title="Book the room. Ask the question. Start from Davis."
        copy="Office hours are 3:00pm–8:00pm. Use direct booking for live rates, or reach the front desk for pets, late arrival, and group stays."
        primary="Check Live Availability"
        secondaryHref="/location"
        secondary="Drive Times & Map"
      />
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <a href={mapHref} target="_blank" rel="noopener noreferrer" className="contact-card">
              <MapPin aria-hidden="true" size={24} />
              <span>Address (Opens Google Maps)</span>
              <strong>{formattedAddress()}</strong>
            </a>
            <a href={phoneTelHref()} className="contact-card">
              <Phone aria-hidden="true" size={24} />
              <span>Phone · Office 3:00pm – 8:00pm</span>
              <strong>{site.phone}</strong>
            </a>
            <a href={`mailto:${site.email}`} className="contact-card">
              <Mail aria-hidden="true" size={24} />
              <span>Email</span>
              <strong>{site.email}</strong>
            </a>
          </div>

          <div className="late-arrival-note">
            <h2 id="arriving-after-8pm-check-in">Arriving after 8:00pm office hours?</h2>
            <p>
              Standard check-in starts at 4:00pm and the Alpine Lodge office is staffed from
              3:00pm to 8:00pm. If your drive into Davis will arrive after 8:00pm—common for
              Friday-night ski trips or late work shifts—call{" "}
              <a href={phoneTelHref()}>{site.phone}</a> earlier in the day so the front desk
              can coordinate your check-in.
            </p>
          </div>

          <div className="contact-essentials-wrap">
            <StayEssentials id="contact-stay-essentials" title="Office hours, check-in & arrival info" />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <CrewInquiryForm heading="Need multiple rooms or arriving after 8:00pm?" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="booking-note">
            <div>
              <h2 id="single-room-live-rates">
                For single-room rates and availability, use the live booking page.
              </h2>
              <p>
                The Reserve Now button opens Alpine Lodge direct reservations in a new tab.
              </p>
            </div>
            <BookingButton>Reserve Now</BookingButton>
          </div>
          <PageFreshness path="/contact" title="Contact Alpine Lodge, Davis WV" />
        </div>
      </section>
    </>
  );
}
