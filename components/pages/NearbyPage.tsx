"use client";

import { useMemo, useState } from "react";
import { businessFilters, nearbyBusinesses } from "@/data/localData";
import { Badge, ButtonLink, Card, EmptyState, FilterRow, PageHeader, SearchBar } from "@/components/ui/primitives";
import type { BusinessFilter } from "@/types/localLoop";

export function NearbyPage() {
  const [filter, setFilter] = useState<BusinessFilter>("All");
  const [query, setQuery] = useState("");
  const businesses = useMemo(() => {
    const normalizedQuery = query.toLowerCase();
    return nearbyBusinesses.filter((business) => {
      const matchesFilter = filter === "All" || business.type === filter;
      return matchesFilter && `${business.name} ${business.type} ${business.offer}`.toLowerCase().includes(normalizedQuery);
    });
  }, [filter, query]);

  return (
    <section>
      <PageHeader title="New in Bandra" copy="Fresh businesses, offers and useful places close to you." action={<ButtonLink href="/create">List a place</ButtonLink>} />
      <SearchBar value={query} onChange={setQuery} placeholder="Search businesses..." label="Search businesses" />
      <FilterRow filters={businessFilters} active={filter} onChange={setFilter} label="Filter businesses" />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {businesses.map((business) => (
          <Card key={business.name}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-extrabold tracking-[-0.03em]">{business.name}</h3>
                <p className="mt-2 font-bold text-emerald-600">{business.offer}</p>
                <p className="mt-1 text-sm text-local-muted">{business.place} · {business.distance}</p>
              </div>
              <Badge tone={business.tone}>{business.type}</Badge>
            </div>
            <div className="mt-5 flex gap-3 text-sm font-bold text-brand-700">
              <button type="button">Call</button>
              <button type="button">WhatsApp</button>
              <button type="button">Directions</button>
            </div>
          </Card>
        ))}
      </div>
      {!businesses.length ? <div className="mt-5"><EmptyState title="No businesses found" copy="Try changing the search or category filter." /></div> : null}
    </section>
  );
}
