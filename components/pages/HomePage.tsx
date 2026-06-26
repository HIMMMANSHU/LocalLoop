"use client";

import { useMemo, useState } from "react";
import { useLocalLoop } from "@/components/LocalLoopProvider";
import { postFilters } from "@/data/localData";
import { Badge, Card, EmptyState, FilterRow, PageHeader, SearchBar } from "@/components/ui/primitives";
import { BookmarkIcon } from "@/components/ui/icons";
import type { Post, PostFilter } from "@/types/localLoop";

export function HomePage() {
  const { posts, savedPosts, toggleSaved, showToast } = useLocalLoop();
  const [filter, setFilter] = useState<PostFilter>("All");
  const [query, setQuery] = useState("");
  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.toLowerCase();
    return posts.filter((post) => {
      const matchesFilter = filter === "All" || post.category === filter;
      const searchable = `${post.title} ${post.body} ${post.author} ${post.category}`.toLowerCase();
      return matchesFilter && searchable.includes(normalizedQuery);
    });
  }, [filter, posts, query]);

  return (
    <div className="grid gap-7 xl:grid-cols-[1fr_320px]">
      <section>
        <PageHeader title="LocalLoop - Bandra" copy="See what neighbors are asking, sharing, and recommending around you." />
        <SearchBar value={query} onChange={setQuery} placeholder="Search local posts..." label="Search local posts" />
        <FilterRow filters={postFilters} active={filter} onChange={setFilter} label="Filter posts" />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} saved={savedPosts.includes(post.id)} onSave={() => toggleSaved(post.id)} onAction={showToast} />
          ))}
        </div>
        {!filteredPosts.length ? <div className="mt-5"><EmptyState title="No posts found" copy="Try a different search term or category filter." /></div> : null}
      </section>
      <InsightsPanel
        title="Today nearby"
        stats={[
          ["12", "new posts"],
          ["4", "local offers"],
          ["9", "recommendations"]
        ]}
      />
    </div>
  );
}

function PostCard({ post, saved, onSave, onAction }: { post: Post; saved: boolean; onSave: () => void; onAction: (message: string) => void }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-700" aria-hidden="true">{post.initials}</div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-extrabold tracking-[-0.02em]">{post.author}</h3>
              <Badge tone={post.tone}>{post.category}</Badge>
            </div>
            <p className="mt-1 text-sm text-local-muted">{post.time}</p>
          </div>
        </div>
        <button type="button" onClick={onSave} aria-label={saved ? "Remove saved post" : "Save post"} aria-pressed={saved} className={`rounded-full p-2 ${saved ? "bg-brand-100 text-brand-700" : "text-local-muted hover:bg-slate-100"}`}>
          <BookmarkIcon />
        </button>
      </div>
      <h2 className="mt-4 font-display text-xl font-extrabold tracking-[-0.03em]">{post.title}</h2>
      <p className="mt-2 leading-7 text-local-muted">{post.body}</p>
      <div className="mt-5 flex gap-4 text-sm font-bold text-local-muted">
        <button type="button" onClick={() => onAction("Reply flow will connect to backend later.")}>Reply</button>
        <button type="button" onClick={onSave}>{saved ? "Saved" : "Save"}</button>
        <button type="button" onClick={() => onAction("Thanks — report tooling will live in moderation APIs.")}>Report</button>
      </div>
    </Card>
  );
}

function InsightsPanel({ title, stats }: { title: string; stats: [string, string][] }) {
  return (
    <aside className="rounded-3xl bg-white p-6 shadow-soft">
      <h2 className="font-display text-xl font-extrabold tracking-[-0.03em]">{title}</h2>
      <div className="mt-5 grid gap-3">
        {stats.map(([value, label]) => (
          <div key={label} className="rounded-2xl bg-brand-50 p-4">
            <div className="text-3xl font-extrabold text-brand-700">{value}</div>
            <div className="text-sm font-semibold text-local-muted">{label}</div>
          </div>
        ))}
      </div>
    </aside>
  );
}
