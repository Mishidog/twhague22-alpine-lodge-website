"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { getCookieConsent } from "./CookieNotice";

export function BookingButton({
  children = "Reserve Now",
  className = "",
  compact = false,
  variant = "primary"
}) {
  const tone = variant === "primary" ? "button-primary" : "button-secondary";

  const handleClick = () => {
    if (getCookieConsent() !== "declined") {
      track("Booking Link Clicked");
    }
  };

  return (
    <a
      className={`button ${tone} ${compact ? "button-compact" : ""} ${className}`.trim()}
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={compact ? 16 : 18} />
    </a>
  );
}

export function SecondaryLink({ href, children, className = "" }) {
  return (
    <Link className={`button button-secondary ${className}`.trim()} href={href}>
      {children}
    </Link>
  );
}
