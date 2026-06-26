"use client";

import { useMemo, useState } from "react";
import { serviceFilters, services } from "@/data/localData";
import { Badge, ButtonLink, Card, FilterRow, PageHeader } from "@/components/ui/primitives";
import type { ServiceFilter } from "@/types/localLoop";

export function ServicesPage() {
  const [filter, setFilter] = useState<ServiceFilter>("All");
  const servicesList = useMemo(() => services.filter((service) => filter === "All" || service.type === filter), [filter]);

  return (
    <section>
      <PageHeader title="Trusted Services" copy="Find providers recommended by people who live nearby." action={<ButtonLink href="/create">Add</ButtonLink>} />
      <FilterRow filters={serviceFilters} active={filter} onChange={setFilter} label="Filter services" />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {servicesList.map((service) => (
          <Card key={service.name}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-extrabold tracking-[-0.03em]">{service.name}</h3>
                <p className="mt-2 text-local-muted">{service.area}, recommended by {service.locals} locals</p>
                <p className="mt-2 font-bold text-amber-600">★ {service.rating}</p>
              </div>
              <Badge tone="green">{service.type}</Badge>
            </div>
            <div className="mt-5 flex gap-3 text-sm font-bold text-brand-700">
              <button type="button">Call</button>
              <button type="button">WhatsApp</button>
              <button type="button">Save</button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
