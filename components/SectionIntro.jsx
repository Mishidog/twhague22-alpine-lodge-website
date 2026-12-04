import { slugifyHeading } from "@/data/site";

export function SectionIntro({ title, copy, align = "left", heading = "h2", id }) {
  const Heading = heading;
  const headingId = id || (heading !== "h1" ? slugifyHeading(title) : undefined);

  return (
    <div className={`section-intro section-intro-${align}`}>
      <Heading id={headingId}>{title}</Heading>
      {copy && <p>{copy}</p>}
    </div>
  );
}
