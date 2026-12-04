import { FaqBrowser } from "@/components/FaqBrowser";
import { JsonLd } from "@/components/JsonLd";
import { PageFreshness } from "@/components/PageFreshness";
import { PageHero } from "@/components/PageHero";
import { faqGroups, faqs, pageMetadata } from "@/data/site";

export const metadata = pageMetadata({
  title: "Davis WV Hotel FAQ: Pets, Wi-Fi & Policies",
  description:
    "Answers about booking Alpine Lodge in Davis, WV, including pets, Wi-Fi, room amenities, check-in, office hours, ski access, Blackwater Falls, group bookings, and local planning.",
  path: "/faq"
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer }
          }))
        }}
      />
      <PageHero
        compact
        title="Answers before you book the Davis room."
        copy="Search or filter by category for check-in times, office hours, pets, room amenities, rentals, and local planning."
        primary="Reserve Now"
        secondaryHref="/contact"
        secondary="Contact The Lodge"
      />
      <section className="section">
        <div className="container">
          <FaqBrowser groups={faqGroups} />
          <PageFreshness path="/faq" title="Davis WV Hotel FAQ: Pets, Wi-Fi & Policies | Alpine Lodge" />
        </div>
      </section>
    </>
  );
}
