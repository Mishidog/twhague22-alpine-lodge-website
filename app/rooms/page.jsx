import Image from "next/image";
import { CheckCircle2, XCircle } from "lucide-react";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { StayEssentials } from "@/components/StayEssentials";
import { amenityGroups, pageMetadata, rooms, slugifyHeading } from "@/data/site";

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

const roomSpecRows = [
  {
    type: "King Room",
    beds: "1 King bed",
    bestFor: "Solo travelers, couples, single-occupancy work stays",
    essentials: "Private bath, refrigerator, flat-screen TV, DirecTV, free Wi-Fi",
    pets: "Designated rooms only — confirm when booking"
  },
  {
    type: "Two-Queen Room",
    beds: "2 Queen beds",
    bestFor: "Friends, families, crew teammates, dog-friendly road trips",
    essentials: "Private bath, refrigerator, flat-screen TV, DirecTV, free Wi-Fi",
    pets: "Designated rooms only — confirm when booking"
  },
  {
    type: "Three-Bed Group Room",
    beds: "3 beds",
    bestFor: "Ski groups, mountain biking crews, families sharing one base",
    essentials: "Private bath, refrigerator, flat-screen TV, DirecTV, free Wi-Fi",
    pets: "Confirm current availability with front desk"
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
            id="compare-room-setups"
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
                  <h3 id={slugifyHeading(room.title)}>{room.title}</h3>
                  <p>{room.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="spec-table-block">
            <h2 id="room-comparison-table">Room specifications at a glance</h2>
            <p className="spec-table-intro">
              Every room at Alpine Lodge (850 Sawmill Lane, Davis, WV) is smoke-free and includes a
              private bathroom, in-room refrigerator, flat-screen TV with DirecTV, and free Wi-Fi.
            </p>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Room Type</th>
                    <th scope="col">Bed Setup</th>
                    <th scope="col">Best Fit</th>
                    <th scope="col">Included Essentials</th>
                    <th scope="col">Pet-Friendly Status</th>
                  </tr>
                </thead>
                <tbody>
                  {roomSpecRows.map((row) => (
                    <tr key={row.type}>
                      <th scope="row">{row.type}</th>
                      <td>{row.beds}</td>
                      <td>{row.bestFor}</td>
                      <td>{row.essentials}</td>
                      <td>{row.pets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            id="what-comes-with-your-stay"
            title="What comes with your stay."
            copy="Organized by what is inside every room, what is available on property, and how direct booking works."
          />
          <div className="amenity-buckets">
            {amenityGroups.map((group) => (
              <div key={group.title} className="amenity-bucket">
                <h3 id={slugifyHeading(group.title)}>{group.title}</h3>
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

          <div className="tradeoff-panel">
            <h2 id="when-not-to-book-alpine-lodge">
              When Alpine Lodge is—and is not—the right fit
            </h2>
            <p className="spec-table-intro">
              Honest trade-offs up front so you choose the lodging style that matches your trip.
            </p>
            <div className="tradeoff-grid">
              <div className="tradeoff-col">
                <h3 id="strong-fit-for-alpine-lodge">Strong fit if you want:</h3>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    <span>A clean, practical Davis room starting from $99 on select dates instead of resort pricing.</span>
                  </li>
                  <li>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    <span>Fast 2-to-20-minute access to downtown Davis, Blackwater Falls, Thomas, Timberline, and White Grass.</span>
                  </li>
                  <li>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    <span>Blackwater Bikes directly across the street and Driftland Ski Shop ~1/8 mile away.</span>
                  </li>
                  <li>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    <span>In-room refrigerator, private bath, Wi-Fi, on-site laundry, and ice for outdoor or work stays.</span>
                  </li>
                </ul>
              </div>
              <div className="tradeoff-col tradeoff-col-caveat">
                <h3 id="when-to-book-elsewhere">Consider another option if you need:</h3>
                <ul className="check-list check-list-caveat">
                  <li>
                    <XCircle aria-hidden="true" size={18} />
                    <span>On-site breakfast or restaurant service—breakfast is not included and the former Sawmill Restaurant is permanently closed.</span>
                  </li>
                  <li>
                    <XCircle aria-hidden="true" size={18} />
                    <span>A 24-hour staffed front desk—the lodge office is open 3:00pm–8:00pm (arrivals after 8:00pm require calling 304-259-5245 ahead).</span>
                  </li>
                  <li>
                    <XCircle aria-hidden="true" size={18} />
                    <span>Slopeside ski-in/ski-out lodging, pools, hot tubs, or resort spa amenities.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section room-gallery-section">
        <div className="container">
          <SectionIntro
            id="inside-the-rooms"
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
          <StayEssentials id="room-stay-essentials" />
          <div className="booking-note booking-note-spaced">
            <div>
              <h2 id="check-room-availability-rates">Check current room availability and live rates.</h2>
              <p>
                For pet-friendly rooms, group questions, or late arrival coordination after 8:00pm,
                reserve directly or call 304-259-5245 during 3:00pm–8:00pm office hours.
              </p>
            </div>
            <div className="hero-actions">
              <BookingButton>Check Availability</BookingButton>
              <SecondaryLink href="/faq">Read Full FAQ</SecondaryLink>
            </div>
          </div>
          <PageFreshness path="/rooms" title="Davis WV Hotel Rooms & Amenities | Alpine Lodge" />
        </div>
      </section>
    </>
  );
}
