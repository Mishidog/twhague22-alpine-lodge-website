"use client";

import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function BookRedirect() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.replace(site.bookingUrl);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="section">
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${site.bookingUrl}`} />
      </noscript>
      <div className="container book-redirect">
        <h1>Taking you to Alpine Lodge reservations&hellip;</h1>
        <p>
          You are being forwarded to our direct booking page for current room
          availability and live rates.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={site.bookingUrl}>
            <span>Continue to Booking</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
