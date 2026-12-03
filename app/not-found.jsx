import Link from "next/link";
import { BookingButton } from "@/components/BookingButton";

export default function NotFound() {
  return (
    <section className="simple-page">
      <h1>This trail does not go where we thought.</h1>
      <p>
        The page you were looking for could not be found. Head back to Alpine
        Lodge planning pages or reserve a room for your Davis trip.
      </p>
      <div className="hero-actions">
        <BookingButton>Reserve Your Room</BookingButton>
        <Link className="button button-secondary" href="/">
          Back Home
        </Link>
      </div>
    </section>
  );
}
