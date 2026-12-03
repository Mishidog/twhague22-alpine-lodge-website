import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookingButton, SecondaryLink } from "@/components/BookingButton";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionIntro } from "@/components/SectionIntro";
import { pageMetadata } from "@/data/site";
import {
  catalogUpdated,
  knowledgeCatalog,
  lodgingCatalogJsonLd,
  lodgingServices,
  policyKnowledge,
  rateKnowledge
} from "@/data/knowledgeCatalog.mjs";

export const metadata = pageMetadata({
  title: "Alpine Lodge Fact Sheet & Reference",
  description:
    "Quick reference sheet for Alpine Lodge rooms, rate guidance, amenities, nearby attractions, pet-friendly lodging, and guest policies in Davis, WV.",
  path: "/knowledge-catalog",
  robots: { index: false, follow: true }
});

export default function KnowledgeCatalogPage() {
  const policyFaqItems = policyKnowledge.map((policy) => ({
    question: policy.name,
    answer: policy.summary
  }));

  return (
    <>
      <JsonLd data={lodgingCatalogJsonLd()} />
      <PageHero
        compact
        title="Alpine Lodge Fact Sheet & Quick Reference"
        copy="Verified facts for rooms, rate guidance, amenities, nearby attractions, pet-friendly lodging, and guest policies."
        primary="Check Live Rates"
        secondaryHref="/rates"
        secondary="View Rate Guidance"
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2>Verified lodge facts in one place.</h2>
          </div>
          <div className="prose">
            <p>{knowledgeCatalog.organization.positioning}</p>
            <p>
              Use this summary sheet to verify key stay details at a glance or pull
              structured JSON and Markdown files for planning tools.
            </p>
            <p className="fine-print">Last updated: {catalogUpdated}.</p>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            title="Core lodging categories"
            copy="Room basics, crew stays, pet-friendly options, and Davis-area basecamp facts."
          />
          <div className="card-grid">
            {lodgingServices.map((service) => (
              <article key={service.id} className="info-card">
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <Link className="text-link" href={service.url}>
                  <span>View page</span>
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            title="Rate guidance"
            copy="Public starting guidance is clear, while exact live pricing always stays on the direct booking page."
          />
          <div className="card-grid card-grid-two">
            {rateKnowledge.map((item) => (
              <article key={item.id} className="info-card">
                <h3>{item.name}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <SectionIntro
            title="Guest policies"
            copy="Confirmed check-in, office hours, cancellation, smoking, and pet policy summaries."
          />
          <FaqAccordion items={policyFaqItems} defaultOpen />
        </div>
      </section>

      <section className="section">
        <div className="container booking-note">
          <div>
            <h2>Structured reference files</h2>
            <p>
              Download or inspect the static JSON and Markdown files published alongside this page.
            </p>
            <div className="hero-actions">
              <SecondaryLink href="/catalog/knowledge-catalog.json">Catalog JSON</SecondaryLink>
              <SecondaryLink href="/lodging.md">Lodging Markdown</SecondaryLink>
            </div>
          </div>
          <BookingButton>Check Live Rates</BookingButton>
        </div>
      </section>
    </>
  );
}
