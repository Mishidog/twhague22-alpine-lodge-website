"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { formattedAddress, mapUrl, nav, phoneTelHref, rateSignal, site } from "@/data/site";
import { BookingButton } from "./BookingButton";

function isActiveRoute(pathname, href) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  if (pathname === href || pathname.startsWith(`${href}/`)) return true;
  if (href === "/experiences" && pathname.startsWith("/trip-guides")) return true;
  return false;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const phoneHref = phoneTelHref();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="top-strip">
        <a href={mapUrl()} target="_blank" rel="noopener noreferrer" className="top-strip-address">
          <MapPin aria-hidden="true" size={15} />
          {formattedAddress()}
        </a>
        <a href={phoneHref} className="top-strip-phone">
          {site.phone}
        </a>
      </div>
      <div className="nav-shell">
        <Link href="/" className="brand" aria-label="Alpine Lodge home">
          <Image
            src="/images/alpine-lodge-logo.png"
            alt="Alpine Lodge"
            width={210}
            height={96}
            priority
          />
        </Link>
        <nav
          id="primary-navigation"
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {nav.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/rates"
            className="mobile-only-nav-link"
            aria-current={isActiveRoute(pathname, "/rates") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Rates (from $99)
          </Link>
          <Link
            href="/contact"
            className="mobile-only-nav-link"
            aria-current={isActiveRoute(pathname, "/contact") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Contact &amp; Directions
          </Link>
        </nav>
        <div className="header-actions">
          <Link
            href="/rates"
            className="rate-badge hdr-rates-btn"
            aria-label="View rooms from 99 dollars on select dates and current rate guidance"
          >
            <strong>{rateSignal.eyebrow}</strong>
            <em>{rateSignal.headerNote}</em>
          </Link>
          <BookingButton compact variant="primary" />
          <a className="hdr-call" href={phoneHref} aria-label={`Call Alpine Lodge at ${site.phone}`}>
            <Phone aria-hidden="true" size={18} />
          </a>
          <button
            ref={toggleRef}
            className="mobile-menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
