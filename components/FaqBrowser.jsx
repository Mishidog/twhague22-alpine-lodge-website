"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";

export function FaqBrowser({ groups }) {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState("all");
  const [expandAll, setExpandAll] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return groups
      .filter((group) => activeGroup === "all" || group.title === activeGroup)
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          if (!normalizedQuery) return true;
          return (
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.toLowerCase().includes(normalizedQuery)
          );
        })
      }))
      .filter((group) => group.items.length > 0);
  }, [groups, activeGroup, normalizedQuery]);

  const totalMatches = filteredGroups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="faq-browser">
      <div className="filter-bar">
        <div className="search-input-wrap">
          <Search aria-hidden="true" size={18} />
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search check-in, pets, Wi-Fi, ski rentals, Sawmill..."
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X aria-hidden="true" size={16} />
            </button>
          )}
        </div>
        <div className="filter-pills" role="tablist" aria-label="FAQ categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "all"}
            className={`filter-pill ${activeGroup === "all" ? "is-active" : ""}`.trim()}
            onClick={() => setActiveGroup("all")}
          >
            All ({groups.reduce((s, g) => s + g.items.length, 0)})
          </button>
          {groups.map((group) => (
            <button
              key={group.title}
              type="button"
              role="tab"
              aria-selected={activeGroup === group.title}
              className={`filter-pill ${activeGroup === group.title ? "is-active" : ""}`.trim()}
              onClick={() => setActiveGroup(group.title)}
            >
              {group.title} ({group.items.length})
            </button>
          ))}
        </div>
        <div className="filter-meta">
          <span>
            Showing {totalMatches} {totalMatches === 1 ? "answer" : "answers"}
          </span>
          <button
            type="button"
            className="text-link filter-toggle-btn"
            onClick={() => setExpandAll((prev) => !prev)}
          >
            {expandAll ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      {filteredGroups.length === 0 ? (
        <div className="empty-filter-state">
          <p>No FAQ answers matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => {
              setQuery("");
              setActiveGroup("all");
            }}
          >
            Show all questions
          </button>
        </div>
      ) : (
        <div className="faq-groups">
          {filteredGroups.map((group) => (
            <section key={group.title} className="faq-group" aria-labelledby={`faq-${group.title}`}>
              <h2 id={`faq-${group.title}`}>{group.title}</h2>
              <div className="faq-list">
                {group.items.map((faq) => (
                  <details
                    key={`${faq.question}-${expandAll || Boolean(normalizedQuery)}`}
                    open={expandAll || Boolean(normalizedQuery) || undefined}
                  >
                    <summary>
                      <span>{faq.question}</span>
                      <ChevronDown className="faq-chevron" aria-hidden="true" size={18} />
                    </summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
