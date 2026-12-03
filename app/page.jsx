import Image from "next/image";
import Link from "next/link";
import {
  Bath,
  Bike,
  Car,
  CheckCircle2,
  Dog,
  Mountain,
  Music,
  PawPrint,
  Refrigerator,
  Snowflake,
  Trees,
  Tv,
  Wifi
} from "lucide-react";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { ExperienceCard } from "@/components/ExperienceCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { ReviewCard } from "@/components/ReviewCard";
import { SectionIntro } from "@/components/SectionIntro";
import {
  amenityHighlights,
  experiences,
  guestQuotes,
  highlights,
  homepageFaqs,
  pageMetadata,
  phoneTelHref,
  rateSignal,
  rooms,
  site,
  tripGuides
} from "@/data/site";

export const metadata = pageMetadata({
  title: {
    absolute: "Davis WV Lodging Near Blackwater Falls & Canaan Valley | Alpine Lodge"
  },
  description:
    "Alpine Lodge offers Davis, WV rooms from $99 on select dates near Blackwater Falls, Canaan Valley, Timberline Mountain, White Grass, Thomas, trails, skiing, food, and music.",
  path: "/"
});

const activityLinks = [
  { label: "Waterfalls", href: "/experiences/blackwater-falls-lodging", icon: Trees },
  { label: "Skiing", href: "/experiences/timberline-mountain-lodging", icon: Snowflake },
  { label: "Hiking", href: "/experiences/hiking-near-davis-wv", icon: Mountain },
  { label: "Biking", href: "/experiences/mountain-biking-davis-wv", icon: Bike },
  { label: "Food & music", href: "/experiences/thomas-wv-music-food", icon: Music },
  { label: "Pet-friendly rooms", href: "/experiences/pet-friendly-lodging-davis-wv", icon: Dog }
];

const featuredSlugs = [
  "blackwater-falls-lodging",
  "timberline-mountain-lodging",
  "mountain-biking-davis-wv",
  "thomas-wv-music-food"
];

const hubDestinations = [
  { name: "Blackwater Falls", time: "~5 min", href: "/experiences/blackwater-falls-lodging", pos: "node-one" },
  { name: "Thomas", time: "~10 min", href: "/experiences/thomas-wv-music-food", pos: "node-two" },
  { name: "Canaan Valley", time: "~15 min", href: "/experiences/canaan-valley-lodging", pos: "node-three" },
  { name: "Timberline", time: "~20 min", href: "/experiences/timberline-mountain-lodging", pos: "node-four" },
  { name: "White Grass", time: "~20 min", href: "/experiences/white-grass-ski-lodging", pos: "node-five" },
  { name: "Dolly Sods", time: "Plan ahead", href: "/experiences/dolly-sods-weekend", pos: "node-six" }
];

const amenityIcons = {
  bath: Bath,
  booking: CheckCircle2,
  paw: PawPrint,
  refrigerator: Refrigerator,
  tv: Tv,
  wifi: Wifi
};

export default function HomePage() {
  const featuredExperiences = featuredSlugs
    .map((slug) => experiences.find((item) => item.slug === slug))
    .filter(Boolean);

  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homepageFaqs.map((faq) => ({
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
      <section className="home-hero">
        <Image
          src="/images/alpine-lodge-property.jpeg"
          alt="Mountain landscape near Alpine Lodge in Davis, West Virginia"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Alpine Lodge: your Davis basecamp for the whole Tucker County trip.</h1>
          <p>
            Check in on Sawmill Lane with rooms from $99 on select dates, then point
            the day toward waterfalls, trails, skiing, food, music, and mountain air.
          </p>
          <div className="hero-actions">
            <BookingButton variant="primary">Reserve Your Room</BookingButton>
            <SecondaryLink href="/experiences">Explore The Area</SecondaryLink>
          </div>
          <ul className="hero-facts" aria-label="Alpine Lodge highlights">
            {highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 aria-hidden="true" size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="quick-plan band" aria-label="Quick trip links">
        <div className="container quick-plan-grid">
          {activityLinks.map(({ label, href, icon: Icon }) => (
            <Link key={label} href={href} className="quick-item">
              <Icon aria-hidden="true" size={22} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section basecamp-story">
        <div className="container">
          <div className="split">
            <div>
              <h2>Not a luxury resort. A smarter place to start the trip.</h2>
            </div>
            <div className="prose">
              <p>
                You are booking a room in Davis, not a resort itinerary. That is the
                point. Alpine Lodge puts value-minded travelers close to the Tucker
                County places they already searched for.
              </p>
              <p>
                Sleep here, keep the plan flexible, and use the rest of the trip
                spend for lift tickets, local food, gear, music, gas, and one more
                stop before heading home.
              </p>
            </div>
          </div>

          <div
            className="basecamp-image-sequence"
            role="group"
            aria-label="A Tucker County day from Alpine Lodge"
          >
            <figure className="sequence-frame sequence-frame-wide">
              <Image
                src="/images/blackwater-falls.jpg"
                alt="Blackwater Falls near Davis, West Virginia"
                fill
                sizes="(max-width: 767px) 100vw, 42vw"
              />
              <figcaption>
                <strong>Go outside</strong>
                <span>Blackwater Falls, about 5 minutes away</span>
              </figcaption>
            </figure>
            <figure className="sequence-frame">
              <Image
                src="/images/downtown-davis-wv.jpeg"
                alt="Downtown Davis, West Virginia near Alpine Lodge"
                fill
                sizes="(max-width: 767px) 100vw, 29vw"
              />
              <figcaption>
                <strong>Come back to Davis</strong>
                <span>Park once. Keep tomorrow flexible.</span>
              </figcaption>
            </figure>
            <figure className="sequence-frame">
              <Image
                src="/images/alpine-lodge-king-room.jpg"
                alt="King guest room at Alpine Lodge in Davis, West Virginia"
                fill
                sizes="(max-width: 767px) 100vw, 29vw"
              />
              <figcaption>
                <strong>Reset and go again</strong>
                <span>Private bath, refrigerator, Wi-Fi, and sleep</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            title="Check the room basics in ten seconds."
            copy="Private bath, Wi-Fi, refrigerator, TV, direct booking, and designated pet-friendly rooms when the right room is available."
          />
          <div className="amenity-proof-grid">
            {amenityHighlights.map((item) => {
              const Icon = amenityIcons[item.icon] || CheckCircle2;
              return (
                <div key={item.title} className="amenity-proof-card">
                  <Icon aria-hidden="true" size={24} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="callout-pair">
            <div className="callout-card">
              <PawPrint aria-hidden="true" size={28} />
              <div>
                <h3>Bring the dog — book the right room</h3>
                <p>
                  Designated pet-friendly rooms are available for Davis road trips.
                  Confirm availability and current pet terms when booking.
                </p>
              </div>
              <BookingButton>Check Pet Rooms</BookingButton>
            </div>
            <div className="callout-card">
              <Car aria-hidden="true" size={28} />
              <div>
                <h3>Working in Tucker County?</h3>
                <p>
                  Contractors and work crews get Wi-Fi, fridges, laundry machines,
                  ice, and group booking options by phone.
                </p>
              </div>
              <SecondaryLink href="/crew-lodging-davis-wv">Crew Lodging</SecondaryLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            title="One room. A whole weekend of options."
            copy="Start with the highlights within 5 to 20 minutes of Davis, or browse all 11 nearby experiences including day trips."
          />
          <div className="card-grid card-grid-two">
            {featuredExperiences.map((item) => (
              <ExperienceCard
                key={item.slug}
                item={item}
                compact
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            ))}
          </div>
          <div className="section-actions">
            <Link className="link-cta" href="/experiences">
              See All 11 Experiences
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container hub-map-section">
          <div>
            <h2>About 5 to 20 minutes from the area&apos;s big reasons to visit.</h2>
            <p>
              Alpine Lodge sits in central Davis — not off to the side. Start with
              Blackwater Falls, head up to Canaan Valley, Timberline, or White Grass,
              and catch dinner or music in Davis or Thomas without changing hotels.
            </p>
            <div className="hero-actions">
              <BookingButton>Reserve Your Room</BookingButton>
              <SecondaryLink href="/location">Drive Times &amp; Map</SecondaryLink>
            </div>
          </div>
          <div
            className="hub-map"
            role="region"
            aria-label="Interactive drive-time map from Alpine Lodge in Davis, WV"
          >
            <Link href="/location" className="hub-center">
              Alpine Lodge<span className="hub-center-sep" />Davis, WV
            </Link>
            {hubDestinations.map((dest) => (
              <Link
                key={dest.href}
                href={dest.href}
                className={`hub-node ${dest.pos}`}
              >
                <span>{dest.name}</span>
                <em>{dest.time}</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container rooms-strip">
          <div>
            <h2>Shower, fridge, Wi-Fi, TV, sleep. Then go again.</h2>
            <p>
              Pick from King, Two-Queen, and Three-Bed room layouts depending on
              your group. Check live availability for exact bed configurations on
              your dates.
            </p>
            <div className="hero-actions">
              <BookingButton>Check Availability</BookingButton>
              <SecondaryLink href="/rooms">Compare Rooms</SecondaryLink>
            </div>
          </div>
          <div className="room-preview-grid">
            {rooms.map((room) => (
              <Link key={room.title} href="/rooms" className="room-preview">
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 22vw"
                />
                <span className="room-preview-label">
                  <strong>{room.title}</strong>
                  <em>{room.caption}</em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="rate-panel">
            <div>
              <h2>{rateSignal.headline}</h2>
              <p>{rateSignal.body}</p>
            </div>
            <div className="hero-actions">
              <BookingButton>{rateSignal.cta}</BookingButton>
              <SecondaryLink href="/rates">How Rates Work</SecondaryLink>
            </div>
          </div>

          <div className="home-guides-block">
            <SectionIntro
              title="Practical plans you can use before you drive."
              copy="Clear itineraries for travelers who want the mountains, a fair room, and a weekend worth the drive."
            />
            <div className="guide-grid">
              {tripGuides.map((guide) => (
                <Link
                  href={`/trip-guides/${guide.slug}`}
                  key={guide.slug}
                  className="guide-card"
                >
                  <Image
                    src={guide.image}
                    alt={guide.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  />
                  <div>
                    <h3>{guide.title}</h3>
                    <p>{guide.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          {guestQuotes.length > 0 && (
            <div className="home-reviews-block">
              <SectionIntro
                title="Clean rooms, helpful service, and a practical stay."
                copy="Selected 5/5 Google reviews from Alpine Lodge guests."
              />
              <div className="review-grid">
                {guestQuotes.map((quote) => (
                  <ReviewCard key={`${quote.name}-${quote.text}`} quote={quote} />
                ))}
              </div>
            </div>
          )}

          <div className="faq-teaser">
            <div>
              <h2>Know what to expect before you arrive.</h2>
              <p>
                Check-in is 4:00pm, check-out is 11:00am, and the office is open
                3:00pm–8:00pm. Read the full FAQ for pets, gear rentals, cancellation,
                and local tips.
              </p>
              <div className="hero-actions">
                <Link className="link-cta" href="/faq">
                  Read All 25 FAQs
                </Link>
              </div>
            </div>
            <div className="compact-faq">
              <FaqAccordion items={homepageFaqs} />
            </div>
          </div>
        </div>
      </section>

      <section className="section final-booking">
        <div className="container final-booking-inner">
          <Car aria-hidden="true" size={34} />
          <h2>Make Davis your launch point.</h2>
          <p>
            Reserve Alpine Lodge, then build the trip around waterfalls, ski areas,
            trails, music, food, and the people you came with.
          </p>
          <div className="hero-actions">
            <BookingButton variant="primary">Reserve Now</BookingButton>
            <a className="button button-secondary" href={phoneTelHref()}>
              Call {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
