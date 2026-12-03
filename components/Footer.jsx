"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { formattedAddress, mapUrl, partnerLinks, phoneTelHref, site } from "@/data/site";
import { openCookiePreferences } from "./CookieNotice";

function TikTokIcon({ size = 20, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const iconMap = {
  Instagram,
  Facebook,
  YouTube: Youtube,
  TikTok: TikTokIcon
};

const footerSiteLinks = [
  { label: "Rooms", href: "/rooms" },
  { label: "Rates", href: "/rates" },
  { label: "Location", href: "/location" },
  { label: "Experiences", href: "/experiences" },
  { label: "Trip Guides", href: "/trip-guides" },
  { label: "Trip Planner", href: "/trip-planner" },
  { label: "Crew Lodging", href: "/crew-lodging-davis-wv" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Photo Credits", href: "/photo-credits" },
  { label: "Privacy & Cookies", href: "/privacy" }
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="footer-brand" aria-label="Alpine Lodge home">
            <Image
              src="/images/alpine-lodge-logo-reverse.png"
              alt="Alpine Lodge"
              width={210}
              height={29}
            />
          </Link>
          <p>
            Rooms from $99 on select dates in Davis, West Virginia for travelers
            who came for waterfalls, trails, skiing, food, music, and mountain air.
          </p>
          <div className="contact-stack">
            <a href={phoneTelHref()}>
              <Phone aria-hidden="true" size={17} />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail aria-hidden="true" size={17} />
              {site.email}
            </a>
            <a href={mapUrl()} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" size={17} />
              {formattedAddress()}
            </a>
          </div>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            {footerSiteLinks.slice(0, 6).map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Lodge Info</h3>
          <ul>
            {footerSiteLinks.slice(6).map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Local &amp; Social</h3>
          <ul>
            {partnerLinks.slice(0, 4).map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="social-links">
            {site.socials.map((social) => {
              const Icon = iconMap[social.label] || Instagram;
              return (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <Icon aria-hidden="true" size={20} />
                </a>
              );
            })}
          </div>
          <p className="fine-print">
            Experience links are provided for planning. Confirm hours, prices,
            conditions, and policies with each operator.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Alpine Lodge · Davis, West Virginia.</span>
        <button
          type="button"
          className="footer-pref-button"
          onClick={openCookiePreferences}
        >
          Cookie preferences
        </button>
      </div>
    </footer>
  );
}
