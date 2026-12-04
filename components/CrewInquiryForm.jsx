"use client";

import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";
import { phoneTelHref, site, slugifyHeading } from "@/data/site";

export function CrewInquiryForm({ heading = "Send a group or crew stay inquiry" }) {
  const [dates, setDates] = useState("");
  const [roomsNeeded, setRoomsNeeded] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const summaryText = [
    "Alpine Lodge Group / Crew Stay Inquiry",
    `Target dates / length of stay: ${dates || "(not specified)"}`,
    `Number of rooms needed: ${roomsNeeded || "(not specified)"}`,
    `Contact name & phone: ${contact || "(not specified)"}`,
    notes ? `Notes: ${notes}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(
    "Group / Crew Lodging Inquiry — Alpine Lodge"
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable.
    }
  };

  return (
    <div className="crew-inquiry-card">
      <div className="crew-inquiry-header">
        <h2 id={slugifyHeading(heading)}>{heading}</h2>
        <p>
          Office hours are 3:00pm–8:00pm at{" "}
          <a href={phoneTelHref()}>{site.phone}</a>. Outside office hours, fill in the basics
          below to draft an email or copy your request for the front desk.
        </p>
      </div>
      <div className="crew-inquiry-grid">
        <div className="field-group">
          <label htmlFor="crew-dates">Target dates &amp; length of stay</label>
          <input
            id="crew-dates"
            type="text"
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            placeholder="e.g., May 12 – May 26 (2 weeks)"
          />
        </div>
        <div className="field-group">
          <label htmlFor="crew-rooms">Number of rooms needed</label>
          <input
            id="crew-rooms"
            type="text"
            value={roomsNeeded}
            onChange={(e) => setRoomsNeeded(e.target.value)}
            placeholder="e.g., 4 rooms (single or shared)"
          />
        </div>
        <div className="field-group">
          <label htmlFor="crew-contact">Your name &amp; callback number</label>
          <input
            id="crew-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g., Dale Miller · 304-555-0199"
          />
        </div>
        <div className="field-group">
          <label htmlFor="crew-notes">Notes (optional)</label>
          <input
            id="crew-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Late arrival, pet-friendly room, truck parking, etc."
          />
        </div>
      </div>
      <div className="hero-actions">
        <a className="button button-primary" href={mailtoHref}>
          <Mail aria-hidden="true" size={18} />
          <span>Open Email Draft</span>
        </a>
        <button type="button" className="button button-secondary" onClick={handleCopy}>
          {copied ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={18} />}
          <span>{copied ? "Details Copied" : "Copy Inquiry Details"}</span>
        </button>
        <a className="button button-secondary" href={phoneTelHref()}>
          <Phone aria-hidden="true" size={18} />
          <span>Call {site.phone}</span>
        </a>
      </div>
    </div>
  );
}
