import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { StayEssentials } from "@/components/StayEssentials";
import { amenityGroups, pageMetadata, rooms } from "@/data/site";

const roomGallery = [
  {
    src: "/images/alpine-lodge-king-room.jpg",
    alt: "King guest room at Alpine Lodge with a window and seating area",
    caption: "King room with seating corner"
  },
  {
    src: "/images/alpine-lodge-king-room-2.jpg",
    alt: "King guest room at Alpine Lodge with bedside lamps",
    caption: "King room bedside layout"
  },
  {
    src: "/images/alpine-lodge-two-queen-room.jpg",
    alt: "Two-queen guest room at Alpine Lodge with a table and chairs",
    caption: "Two-queen room with table & chairs"
  },
  {
    src: "/images/alpine-lodge-queen-room.jpg",
    alt: "Guest room at Alpine Lodge with a bed and work table",
    caption: "Queen room with work table"
  },
  {
    src: "/images/alpine-lodge-three-bed-room.jpg",
    alt: "Spacious Alpine Lodge guest room with three beds",
    caption: "Three-bed group room layout"
  },
  {
    src: "/images/alpine-lodge-three-bed-room-2.jpg",
    alt: "Three-bed Alpine Lodge guest room with flat-screen television",
    caption: "Three-bed room with TV & storage"
  }
];

export const metadata = pageMetadata({
  title: "Davis WV Hotel Rooms & Amenities",
  description:
    "Compare King, Two-Queen, and Three-Bed rooms at Alpine Lodge in Davis, WV with private bathroom, refrigerator, flat-screen TV, Wi-Fi, DirecTV, and designated pet-friendly options.",
  path: "/rooms"
});

export default function RoomsPage() {
  return (
    <>
      <PageHero
        title="King, Two-Queen, and Three-Bed rooms in Davis."
        copy="Private bathroom, refrigerator, flat-screen TV, Wi-Fi, DirecTV, and designated pet-friendly options give travelers the essentials between mountain days."
        image="/images/alpine-lodge-king-room.jpg"
        alt="King guest room at Alpine Lodge in Davis, West Virginia"
        primary="Check Room Availability"
        secondaryHref="/rates"
        secondary="See Rate Guidance"
      />

      <section className="section">
        <div className="container">
          <SectionIntro
            title="Compare room setups."
            copy="Exact layouts and availability vary by date. Select your preferred room type and pet-friendly option directly on the live booking page."
          />
          <div className="room-detail-grid">
            {rooms.map((room) => (
              <article key={room.title} className="room-detail">
                <div className="room-detail-image">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                </div>
                <div className="room-detail-copy">
                  <p className="room-bed-meta">{room.bedSummary}</p>
                  <h3>{room.title}</h3>
                  <p>{room.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            title="What comes with your stay."
            copy="Organized by what is inside every room, what is available on property, and how direct booking works."
          />
          <div className="amenity-buckets">
            {amenityGroups.map((group) => (
              <div key={group.title} className="amenity-bucket">
                <h3>{group.title}</h3>
                <ul className="check-list">
                  {group.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 aria-hidden="true" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section room-gallery-section">
        <div className="container">
          <SectionIntro
            title="Inside the rooms."
            copy="Honest views of the beds, seating, and layouts. Check the live booking page for the exact room type available on your dates."
          />
          <div className="room-gallery">
            {roomGallery.map((image) => (
              <figure key={image.src} className="room-gallery-card">
                <div className="room-gallery-media">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  />
                </div>
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <StayEssentials />
          <div className="booking-note booking-note-spaced">
            <div>
              <h2>Check current room availability and live rates.</h2>
              <p>
                For pet-friendly rooms, group questions, or late arrival coordination,
                reserve directly or contact the front desk before arrival.
              </p>
            </div>
            <div className="hero-actions">
              <BookingButton>Check Availability</BookingButton>
              <SecondaryLink href="/faq">Read Full FAQ</SecondaryLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
