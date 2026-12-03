import { TripPlanner } from "@/components/TripPlanner";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: {
    absolute: "Free Davis WV Trip Planner | Blackwater Falls & Canaan Valley"
  },
  description:
    "Plan a Davis, WV trip with Alpine Lodge as the room for Blackwater Falls, Canaan Valley, Timberline Mountain, Thomas, hiking, skiing, food, and music.",
  path: "/trip-planner"
});

export default function TripPlannerPage() {
  return (
    <>
      <section className="simple-page planner-hero">
        <h1>Ask for a Davis-area trip plan.</h1>
        <p>
          Build a weekend around waterfalls, skiing, biking, pets, food, music, or
          rainy weather — then check live room rates when you are ready to book.
        </p>
        <div className="hero-actions">
          <BookingButton>Reserve Your Basecamp</BookingButton>
          <SecondaryLink href="/trip-guides">Browse Trip Guides</SecondaryLink>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <TripPlanner />
        </div>
      </section>
    </>
  );
}
