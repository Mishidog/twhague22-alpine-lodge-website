import { ExternalLink } from "lucide-react";

export function ExternalLinkCard({ href, label, name }) {
  return (
    <a className="external-link-card" href={href} target="_blank" rel="noopener noreferrer">
      <span className="external-link-type">{label}</span>
      <strong>{name}</strong>
      <ExternalLink className="external-link-icon" aria-hidden="true" size={17} />
    </a>
  );
}
