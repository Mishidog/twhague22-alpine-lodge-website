import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, WalletCards } from "lucide-react";
import { slugifyHeading } from "@/data/site";

export function ExperienceCard({
  item,
  hrefPrefix = "/experiences",
  compact = false,
  sizes = "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
}) {
  return (
    <Link
      className={`experience-card ${compact ? "experience-card-compact" : ""}`.trim()}
      href={`${hrefPrefix}/${item.slug}`}
    >
      <div className="card-image">
        <Image src={item.image} alt={item.alt || item.title} fill sizes={sizes} />
      </div>
      <div className="card-body">
        <h3 id={slugifyHeading(item.title)}>{item.title}</h3>
        {!compact && <p>{item.description}</p>}
        {item.distance && (
          <div className="meta-row">
            <span>
              <Clock aria-hidden="true" size={15} />
              {item.distance}
            </span>
            <span>
              <WalletCards aria-hidden="true" size={15} />
              {item.budget}
            </span>
          </div>
        )}
        <span className={compact ? "link-cta" : "text-link"}>
          {compact ? "View details" : "Plan this trip"} <ArrowRight aria-hidden="true" size={16} />
        </span>
      </div>
    </Link>
  );
}
