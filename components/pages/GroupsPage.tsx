"use client";

import { useLocalLoop } from "@/components/LocalLoopProvider";
import { groups } from "@/data/localData";
import { Badge, ButtonLink, Card, PageHeader } from "@/components/ui/primitives";

export function GroupsPage() {
  const { joinedGroups, toggleGroup } = useLocalLoop();

  return (
    <section>
      <PageHeader
        title="Groups in Bandra"
        copy="Join trusted community spaces or start one for your locality."
        action={
          <div className="flex gap-3">
            <ButtonLink href="/create">Create group</ButtonLink>
            <button type="button" className="rounded-xl border border-blue-200 bg-white px-5 font-bold text-brand-700">Join with code</button>
          </div>
        }
      />
      <div className="mt-5 grid gap-4">
        {groups.map((group) => {
          const joined = joinedGroups.includes(group.name);
          return (
            <Card key={group.name}>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-extrabold tracking-[-0.03em]">{group.name}</h3>
                  <p className="mt-2 text-local-muted">{group.detail}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <Badge tone={group.tone}>{group.privacy}</Badge>
                    <span className="text-sm font-semibold text-local-muted">{group.members} members</span>
                  </div>
                </div>
                <button type="button" onClick={() => toggleGroup(group.name)} aria-pressed={joined} className={`min-w-24 rounded-xl px-5 py-3 font-bold ${joined ? "bg-emerald-100 text-emerald-700" : "bg-brand-700 text-white"}`}>
                  {joined ? "Joined" : "Join"}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
