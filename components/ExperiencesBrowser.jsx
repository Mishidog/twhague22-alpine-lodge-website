"use client";

import { useMemo, useState } from "react";
import { ExperienceCard } from "./ExperienceCard";

const filters = [
  { id: "all", label: "All experiences" },
  { id: "local", label: "5–20 min from Davis" },
  { id: "daytrip", label: "Day trips (1 hr+)" },
  { id: "winter", label: "Winter & snow" },
  { id: "warm", label: "Trails, bikes & rivers" }
];

export function ExperiencesBrowser({ items }) {
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    if (active === "all") return items;
    if (active === "local" || active === "daytrip") {
      return items.filter((item) => item.proximity === active);
    }
    if (active === "winter") {
      return items.filter((item) => item.seasonTag === "winter" || item.seasonTag === "all-year");
    }
    if (active === "warm") {
      return items.filter((item) => item.seasonTag === "warm" || item.seasonTag === "all-year");
    }
    return items;
  }, [items, active]);

  return (
    <div className="experiences-browser">
      <div className="filter-bar filter-bar-compact">
        <div className="filter-pills" role="tablist" aria-label="Filter experiences">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={active === filter.id}
              className={`filter-pill ${active === filter.id ? "is-active" : ""}`.trim()}
              onClick={() => setActive(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <span className="filter-count">
          Showing {filtered.length} of {items.length}
        </span>
      </div>
      <div className="card-grid">
        {filtered.map((item) => (
          <ExperienceCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
