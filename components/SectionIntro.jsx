export function SectionIntro({ title, copy, align = "left", heading = "h2" }) {
  const Heading = heading;

  return (
    <div className={`section-intro section-intro-${align}`}>
      <Heading>{title}</Heading>
      {copy && <p>{copy}</p>}
    </div>
  );
}
