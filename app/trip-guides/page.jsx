import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { pageMetadata, slugifyHeading, tripGuides } from "@/data/site";

export const metadata = pageMetadata({
  title: "Davis WV Trip Guides",
  description:
    "Davis, WV trip guides for Alpine Lodge guests, including ski weekends, rainy days, pet-friendly travel, Blackwater Falls, Thomas, Canaan Valley, and local food.",
  path: "/trip-guides"
});

export default function TripGuidesPage() {
  return (
    <>
      <PageHero
        title="A better mountain weekend starts before you pack the car."
        copy="Use these guides to plan what to do, where to go, what to check, and how to use Alpine Lodge as your Davis base."
        image="/images/alpine-lodge-local-view.jpg"
        alt="Mountain scenery near Davis, West Virginia"
        primary="Reserve Your Room"
        secondaryHref="/trip-planner"
        secondary="Use Trip Planner"
      />
      <section className="section">
        <div className="container">
          <SectionIntro
            id="davis-trip-guides-index"
            title="Built for travelers who want the area more than the lobby."
            copy="Clear day-by-day plans for people who want waterfalls, ski days, food, music, and a sensible room in Davis."
          />
          <div className="guide-list">
            {tripGuides.map((guide) => (
              <Link href={`/trip-guides/${guide.slug}`} key={guide.slug} className="guide-list-card">
                <div className="guide-list-image">
                  <Image
                    src={guide.image}
                    alt={guide.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 300px"
                  />
                </div>
                <div className="guide-list-copy">
                  <h2 id={slugifyHeading(guide.title)}>{guide.title}</h2>
                  <p>{guide.description}</p>
                  <span className="text-link">
                    Open guide <ArrowRight aria-hidden="true" size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <PageFreshness path="/trip-guides" title="Davis WV Trip Guides | Alpine Lodge" />
        </div>
      </section>
    </>
  );
}
