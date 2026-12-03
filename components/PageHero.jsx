import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BookingButton, SecondaryLink } from "./BookingButton";

export function PageHero({
  title,
  copy,
  image,
  alt,
  primary = "Reserve Now",
  secondaryHref,
  secondary = "Explore",
  compact = false,
  breadcrumb
}) {
  return (
    <section className={`page-hero ${compact ? "page-hero-compact" : ""}`.trim()}>
      <div className="page-hero-copy">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            {breadcrumb.map((crumb, index) => (
              <span key={crumb.label} className="breadcrumb-item">
                {index > 0 && <ChevronRight aria-hidden="true" size={14} />}
                {crumb.href ? (
                  <Link href={crumb.href}>{crumb.label}</Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1>{title}</h1>
        {copy && <p className="lead">{copy}</p>}
        <div className="hero-actions">
          <BookingButton variant="primary">{primary}</BookingButton>
          {secondaryHref && <SecondaryLink href={secondaryHref}>{secondary}</SecondaryLink>}
        </div>
      </div>
      {!compact && image && (
        <div className="page-hero-image">
          <Image src={image} alt={alt} fill sizes="100vw" priority />
        </div>
      )}
    </section>
  );
}
