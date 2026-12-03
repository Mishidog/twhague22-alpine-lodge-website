import { SectionIntro } from "@/components/SectionIntro";
import { pageMetadata, phoneTelHref, site } from "@/data/site";

export const metadata = pageMetadata({
  title: "Privacy & Cookies",
  description:
    "How the Alpine Lodge website in Davis, WV handles cookies, browser storage, and visitor privacy.",
  path: "/privacy"
});

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container legal-copy">
        <SectionIntro
          title="Privacy & Cookies: this site does not track you."
          copy="Here is exactly what this website does and does not do with your information."
          heading="h1"
        />
        <h2>Cookies</h2>
        <p>
          The Alpine Lodge website does not set tracking or advertising cookies.
          We do not use advertising pixels or third-party tracking scripts on
          this site.
        </p>
        <h2>Analytics</h2>
        <p>
          We use Vercel Web Analytics to count page visits so we know which
          pages help travelers most. It is cookieless and does not identify you
          personally or follow you across other websites. If you choose Decline
          in the privacy notice (or later via Cookie preferences in the footer),
          analytics and click events are turned off immediately for your visits.
        </p>
        <h2>Your preference choice</h2>
        <p>
          When you accept or decline analytics in the notice on this site, that
          choice is saved in your own browser&apos;s local storage, on your
          device. It is not sent to us. You can update your preference anytime
          from the footer.
        </p>
        <h2>Booking and outside links</h2>
        <p>
          Reservations are handled on our booking platform&apos;s website, which has
          its own privacy and cookie practices. Links to parks, outfitters, and
          other local businesses lead to sites we do not control; check their
          policies directly.
        </p>
        <h2>Information you send us</h2>
        <p>
          If you call, email, or book a room, we use that information to manage
          your stay and answer your questions, and for nothing else.
        </p>
        <h2>Questions</h2>
        <p>
          Contact us at <a href={`mailto:${site.email}`}>{site.email}</a> or{" "}
          <a href={phoneTelHref()}>{site.phone}</a>.
        </p>
      </div>
    </section>
  );
}
