"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { businessFilters, groups, nearbyBusinesses, postFilters, serviceFilters, services } from "@/data/localData";
import { useLocalLoop } from "@/components/LocalLoopProvider";

const toneClasses = {
  blue: "bg-brand-100 text-brand-700",
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700"
};

const navItems = [
  { href: "/home", label: "Home", icon: HomeIcon },
  { href: "/nearby", label: "Nearby", icon: PinIcon },
  { href: "/create", label: "Create", icon: PlusIcon },
  { href: "/groups", label: "Groups", icon: GroupsIcon },
  { href: "/services", label: "Services", icon: WrenchIcon }
];

export function LandingPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_87%_12%,rgba(196,217,255,0.75),transparent_29%),linear-gradient(180deg,#fbfcff_0%,#f4f7fc_100%)]">
      <nav className="mx-auto flex h-20 w-[min(1180px,calc(100%-40px))] items-center justify-between">
        <Brand href="/" />
        <div className="flex items-center gap-2">
          <a href="#features" className="hidden px-3 py-2 text-sm font-semibold text-slate-600 hover:text-brand-700 sm:inline-flex">
            Features
          </a>
          <a href="#community" className="hidden px-3 py-2 text-sm font-semibold text-slate-600 hover:text-brand-700 md:inline-flex">
            Community
          </a>
          <ButtonLink href="/login" variant="outline">
            Log in
          </ButtonLink>
          <ButtonLink href="/signup">Get started</ButtonLink>
        </div>
      </nav>

      <section id="community" className="mx-auto grid min-h-[610px] w-[min(1180px,calc(100%-40px))] items-center gap-14 py-20 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <Eyebrow>Made for real neighborhoods</Eyebrow>
          <h1 className="mt-5 max-w-2xl font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.055em] text-local-ink md:text-7xl">
            Your locality, <span className="text-brand-700">in the loop.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-local-muted">
            Find helpful neighbors, discover places nearby, join trusted groups, and get recommendations that actually come from your community.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/signup">
              Explore your neighborhood <ArrowIcon />
            </ButtonLink>
            <a href="#features" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-blue-200 bg-white px-5 font-bold text-brand-700 hover:bg-brand-50">
              See how it works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-local-muted">
            <div className="flex -space-x-2">
              {["AS", "RM", "MD", "NR"].map((initials, index) => (
                <span key={initials} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-blue-600", "bg-emerald-600", "bg-orange-500", "bg-purple-500"][index]}`}>
                  {initials}
                </span>
              ))}
            </div>
            Join 2,400+ neighbors already in Bandra
          </div>
        </div>

        <div className="relative min-h-[440px] overflow-hidden rounded-[36px] bg-brand-100 p-5 shadow-local">
          <div className="absolute inset-10 rounded-[38%_62%_58%_42%] bg-white/55" />
          <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-700 shadow-[0_0_0_14px_rgba(23,79,170,0.14)]" />
          <HeroFloat className="left-6 top-8" icon={<GroupsIcon />} title="Pickleball partner?" copy="Aman is looking for a player near Carter Road today." />
          <HeroFloat className="right-5 top-32" icon={<PinIcon />} title="New around the corner" copy="Cafe Bloom just opened with a neighborhood welcome offer." tone="green" />
          <HeroFloat className="bottom-8 left-16" icon={<WrenchIcon />} title="Trusted by 24 locals" copy="Ramesh Plumbing is highly recommended nearby." tone="amber" />
        </div>
      </section>

      <section id="features" className="mx-auto w-[min(1180px,calc(100%-40px))] pb-20">
        <div className="mb-7">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em]">Everything nearby, one place</h2>
          <p className="mt-2 text-local-muted">LocalLoop keeps the useful parts of community life easy to find.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <FeatureCard icon={<MessageIcon />} title="Local feed" copy="Ask for help, share an update, find an activity, or tell neighbors what’s happening." />
          <FeatureCard icon={<PinIcon />} title="New nearby" copy="Discover fresh cafés, shops, studios and offers within your neighborhood." />
          <FeatureCard icon={<GroupsIcon />} title="Private groups" copy="Create trusted spaces for societies, clubs and communities with invite codes." />
          <FeatureCard icon={<WrenchIcon />} title="Trusted services" copy="Find plumbers, cooks, tutors and more — recommended by people who live nearby." />
        </div>
      </section>
    </main>
  );
}

export function AuthPage({ mode = "login" }) {
  const router = useRouter();
  const { user, hasHydrated, login, signup } = useLocalLoop();
  const [error, setError] = useState("");
  const isLogin = mode === "login";

  useEffect(() => {
    if (hasHydrated && user) router.replace("/home");
  }, [hasHydrated, user, router]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");

    if (isLogin) {
      const result = login({ email, password });
      if (!result.ok) setError(result.error);
      return;
    }

    const name = String(form.get("name") || "").trim();
    const locality = String(form.get("locality") || "").trim();
    if (!name || !locality || !email || password.length < 6) {
      setError("Please complete every field. Password needs at least 6 characters.");
      return;
    }
    signup({ name, email, password, locality });
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_14%_12%,rgba(23,79,170,0.12),transparent_28%),linear-gradient(135deg,#f9fbff,#eef4ff)] p-5">
      <div className="mx-auto mb-6 w-[min(1060px,100%)] pt-4">
        <Brand href="/" />
      </div>
      <div className="mx-auto grid w-[min(1060px,100%)] overflow-hidden rounded-[32px] bg-white shadow-local lg:grid-cols-[1fr_430px]">
        <section className="bg-brand-900 p-8 text-white md:p-12">
          <Eyebrow light>Your trusted local network</Eyebrow>
          <h1 className="mt-5 max-w-xl font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
            {isLogin ? "Welcome back to your neighborhood." : "A better way to belong locally."}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-blue-100">
            {isLogin ? "Catch up on what matters nearby — without the noise of the whole internet." : "Join neighbors who share useful updates, recommendations, and a little everyday generosity."}
          </p>
          <div className="mt-8 space-y-4">
            <Proof icon={<CheckIcon />} title="Verified locality" copy="Your feed stays relevant to where you live." />
            <Proof icon={<LockIcon />} title="Privacy by design" copy="You control what your community can see." />
          </div>
        </section>

        <section className="p-8 md:p-10">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.04em]">{isLogin ? "Log in to LocalLoop" : "Create your account"}</h2>
          <p className="mt-2 text-local-muted">{isLogin ? "Good to see you again." : "It only takes a minute to join your locality."}</p>

          <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
            {!isLogin ? <Input name="name" label="Full name" placeholder="Harsh Sharma" icon={<UserIcon />} /> : null}
            <Input name="email" label="Email" type="email" placeholder="hello@localloop.in" icon={<MailIcon />} />
            <Input name="password" label="Password" type="password" placeholder={isLogin ? "local123" : "Create a password"} icon={<LockIcon />} />
            {!isLogin ? <Input name="locality" label="Locality" placeholder="Bandra" icon={<PinIcon />} /> : null}

            {error ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}

            <button className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-700 px-5 font-bold text-white shadow-soft hover:bg-brand-800" type="submit">
              {isLogin ? "Log in" : "Create account"}
            </button>
          </form>

          {isLogin ? (
            <p className="mt-5 rounded-2xl bg-brand-50 p-4 text-sm text-local-muted">
              Demo login: <strong className="text-local-ink">hello@localloop.in</strong> / <strong className="text-local-ink">local123</strong>
            </p>
          ) : null}

          <p className="mt-5 text-center text-sm text-local-muted">
            {isLogin ? "New here?" : "Already have an account?"}{" "}
            <Link className="font-bold text-brand-700" href={isLogin ? "/signup" : "/login"}>
              {isLogin ? "Create an account" : "Log in"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export function ProtectedAppShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, hasHydrated, logout } = useLocalLoop();

  useEffect(() => {
    if (hasHydrated && !user) router.replace("/login");
  }, [hasHydrated, user, router]);

  if (!hasHydrated) {
    return <div className="grid min-h-screen place-items-center bg-local-canvas text-sm font-bold text-local-muted">Loading LocalLoop…</div>;
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-local-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-local-line bg-white p-6 lg:block">
        <Brand href="/home" />
        <nav className="mt-10 space-y-2">
          {navItems.map((item) => (
            <NavItem key={item.href} item={item} active={pathname === item.href} />
          ))}
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-6 right-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 font-bold text-slate-600 hover:bg-red-50 hover:text-red-700">
          <LogoutIcon /> Logout
        </button>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-local-line bg-white/90 px-5 py-4 backdrop-blur lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="lg:hidden">
              <Brand href="/home" />
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-local-muted">LocalLoop · {user.locality}</p>
              <h1 className="font-display text-2xl font-extrabold tracking-[-0.04em]">Good afternoon, {user.name.split(" ")[0]}</h1>
            </div>
            <div className="flex items-center gap-3">
              <ButtonLink href="/create">+ Create</ButtonLink>
              <button onClick={logout} className="hidden rounded-xl border border-local-line bg-white px-4 py-3 text-sm font-bold text-local-muted hover:text-red-700 sm:inline-flex">
                Logout
              </button>
              <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 font-extrabold text-brand-700">{user.initials}</div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-[min(1180px,100%)] px-5 py-7 lg:px-8">{children}</main>

        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-local-line bg-white lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 px-2 py-3 text-[11px] font-bold ${pathname === item.href ? "text-brand-700" : "text-local-muted"}`}>
                <Icon />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export function HomePage() {
  const { posts, savedPosts, toggleSaved, showToast } = useLocalLoop();
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesFilter = filter === "All" || post.category === filter;
      const searchable = `${post.title} ${post.body} ${post.author} ${post.category}`.toLowerCase();
      return matchesFilter && searchable.includes(query.toLowerCase());
    });
  }, [filter, posts, query]);

  return (
    <div className="grid gap-7 xl:grid-cols-[1fr_320px]">
      <section>
        <PageHeader title="LocalLoop - Bandra" copy="See what neighbors are asking, sharing, and recommending around you." />
        <SearchBar value={query} onChange={setQuery} placeholder="Search local posts..." />
        <FilterRow filters={postFilters} active={filter} onChange={setFilter} />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} saved={savedPosts.includes(post.id)} onSave={() => toggleSaved(post.id)} onAction={showToast} />
          ))}
        </div>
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

export function NearbyPage() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const businesses = nearbyBusinesses.filter((business) => {
    const matchesFilter = filter === "All" || business.type === filter;
    return matchesFilter && `${business.name} ${business.type} ${business.offer}`.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <section>
      <PageHeader title="New in Bandra" copy="Fresh businesses, offers and useful places close to you." action={<ButtonLink href="/create">List a place</ButtonLink>} />
      <SearchBar value={query} onChange={setQuery} placeholder="Search businesses..." />
      <FilterRow filters={businessFilters} active={filter} onChange={setFilter} />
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
              <button>Call</button>
              <button>WhatsApp</button>
              <button>Directions</button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function GroupsPage() {
  const { joinedGroups, toggleGroup } = useLocalLoop();

  return (
    <section>
      <PageHeader title="Groups in Bandra" copy="Join trusted community spaces or start one for your locality." action={<div className="flex gap-3"><ButtonLink href="/create">Create group</ButtonLink><button className="rounded-xl border border-blue-200 bg-white px-5 font-bold text-brand-700">Join with code</button></div>} />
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
                <button onClick={() => toggleGroup(group.name)} className={`min-w-24 rounded-xl px-5 py-3 font-bold ${joined ? "bg-emerald-100 text-emerald-700" : "bg-brand-700 text-white"}`}>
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

export function ServicesPage() {
  const [filter, setFilter] = useState("All");
  const servicesList = services.filter((service) => filter === "All" || service.type === filter);

  return (
    <section>
      <PageHeader title="Trusted Services" copy="Find providers recommended by people who live nearby." action={<ButtonLink href="/create">Add</ButtonLink>} />
      <FilterRow filters={serviceFilters} active={filter} onChange={setFilter} />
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
              <button>Call</button>
              <button>WhatsApp</button>
              <button>Save</button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function CreatePostPage() {
  const { createPost } = useLocalLoop();
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      category: String(form.get("category") || "Activity"),
      landmark: String(form.get("landmark") || "").trim(),
      title: String(form.get("title") || "").trim(),
      body: String(form.get("body") || "").trim()
    };

    if (!values.title || !values.body) {
      setError("Please add a title and description before posting.");
      return;
    }
    createPost(values);
  }

  return (
    <section className="max-w-3xl">
      <PageHeader title="Create Local Post" copy="Share a need, update, event, recommendation, or local discovery." />
      <Card>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-bold text-local-muted">
              Category
              <select name="category" className="min-h-12 w-full rounded-xl border border-local-line bg-white px-4 text-local-ink outline-none focus:border-brand-700">
                {postFilters.filter((item) => item !== "All").map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <Input name="landmark" label="Landmark" placeholder="Carter Road" />
          </div>
          <Input name="title" label="Title" placeholder="What should neighbors know?" />
          <label className="space-y-2 text-sm font-bold text-local-muted">
            Description
            <textarea name="body" rows={6} className="w-full rounded-xl border border-local-line bg-white px-4 py-3 text-local-ink outline-none focus:border-brand-700" placeholder="Add helpful details..." />
          </label>
          {error ? <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p> : null}
          <button className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-brand-700 px-5 font-bold text-white shadow-soft hover:bg-brand-800" type="submit">
            Post
          </button>
        </form>
      </Card>
    </section>
  );
}

function PostCard({ post, saved, onSave, onAction }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 text-sm font-extrabold text-brand-700">{post.initials}</div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-extrabold tracking-[-0.02em]">{post.author}</h3>
              <Badge tone={post.tone}>{post.category}</Badge>
            </div>
            <p className="mt-1 text-sm text-local-muted">{post.time}</p>
          </div>
        </div>
        <button onClick={onSave} aria-label="Save post" className={`rounded-full p-2 ${saved ? "bg-brand-100 text-brand-700" : "text-local-muted hover:bg-slate-100"}`}>
          <BookmarkIcon />
        </button>
      </div>
      <h2 className="mt-4 font-display text-xl font-extrabold tracking-[-0.03em]">{post.title}</h2>
      <p className="mt-2 leading-7 text-local-muted">{post.body}</p>
      <div className="mt-5 flex gap-4 text-sm font-bold text-local-muted">
        <button onClick={() => onAction("Reply flow will connect to backend later.")}>Reply</button>
        <button onClick={onSave}>{saved ? "Saved" : "Save"}</button>
        <button onClick={() => onAction("Thanks — report tooling will live in moderation APIs.")}>Report</button>
      </div>
    </Card>
  );
}

function PageHeader({ title, copy, action }) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-[-0.045em]">{title}</h1>
        <p className="mt-2 text-local-muted">{copy}</p>
      </div>
      {action}
    </div>
  );
}

function SearchBar({ value, onChange, placeholder }) {
  return (
    <label className="relative block">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-local-muted"><SearchIcon /></span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="min-h-12 w-full rounded-xl border border-local-line bg-white px-12 outline-none focus:border-brand-700 md:max-w-xl" placeholder={placeholder} />
    </label>
  );
}

function FilterRow({ filters, active, onChange }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {filters.map((filter) => (
        <button key={filter} onClick={() => onChange(filter)} className={`rounded-full px-4 py-2 text-sm font-bold ${active === filter ? "bg-brand-700 text-white" : "bg-white text-local-muted hover:text-brand-700"}`}>
          {filter}
        </button>
      ))}
    </div>
  );
}

function InsightsPanel({ title, stats }) {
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

function FeatureCard({ icon, title, copy }) {
  return (
    <article className="rounded-3xl border border-local-line bg-white p-6 shadow-soft">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700">{icon}</div>
      <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 leading-7 text-local-muted">{copy}</p>
    </article>
  );
}

function HeroFloat({ className, icon, title, copy, tone = "blue" }) {
  return (
    <article className={`absolute max-w-[250px] rounded-3xl bg-white p-5 shadow-local ${className}`}>
      <div className={`mb-4 grid h-11 w-11 place-items-center rounded-2xl ${toneClasses[tone]}`}>{icon}</div>
      <h3 className="font-display font-extrabold tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-local-muted">{copy}</p>
    </article>
  );
}

function Proof({ icon, title, copy }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-white/10 p-4">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-700">{icon}</div>
      <div>
        <strong>{title}</strong>
        <p className="text-sm text-blue-100">{copy}</p>
      </div>
    </div>
  );
}

function Input({ name, label, icon, type = "text", placeholder }) {
  return (
    <label className="block space-y-2 text-sm font-bold text-local-muted">
      {label}
      <span className="relative block">
        {icon ? <span className="absolute left-4 top-1/2 -translate-y-1/2 text-local-muted">{icon}</span> : null}
        <input name={name} type={type} placeholder={placeholder} className={`min-h-12 w-full rounded-xl border border-local-line bg-white px-4 text-local-ink outline-none focus:border-brand-700 ${icon ? "pl-12" : ""}`} />
      </span>
    </label>
  );
}

function Card({ children }) {
  return <article className="rounded-3xl border border-local-line bg-white p-5 shadow-soft">{children}</article>;
}

function Badge({ children, tone = "blue" }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${toneClasses[tone] || toneClasses.blue}`}>{children}</span>;
}

function NavItem({ item, active }) {
  const Icon = item.icon;
  return (
    <Link href={item.href} className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 font-bold ${active ? "bg-brand-100 text-brand-700" : "text-local-muted hover:bg-slate-100 hover:text-local-ink"}`}>
      <Icon />
      {item.label}
    </Link>
  );
}

function Brand({ href }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 font-display text-2xl font-extrabold tracking-[-0.04em] text-brand-800">
      <span className="relative h-8 w-8 rounded-xl bg-brand-700 shadow-[inset_0_-7px_12px_rgba(3,29,89,0.2)] before:absolute before:left-2 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-white after:absolute after:bottom-2 after:left-[10px] after:h-[6px] after:w-[11px] after:rounded-[7px_7px_4px_4px] after:bg-white" />
      LocalLoop
    </Link>
  );
}

function ButtonLink({ href, children, variant = "solid" }) {
  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-bold transition hover:-translate-y-0.5 ${variant === "outline" ? "border border-blue-200 bg-white text-brand-700 hover:bg-brand-50" : "bg-brand-700 text-white shadow-soft hover:bg-brand-800"}`}>
      {children}
    </Link>
  );
}

function Eyebrow({ children, light = false }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-extrabold uppercase tracking-[0.18em] ${light ? "bg-white/10 text-blue-100" : "bg-white text-brand-700 shadow-soft"}`}>
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      {children}
    </div>
  );
}

function Icon({ children }) {
  return <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

function HomeIcon() { return <Icon><path d="M3 10.8 12 3l9 7.8v9.1a1.1 1.1 0 0 1-1.1 1.1H4.1A1.1 1.1 0 0 1 3 19.9z" /><path d="M9 21v-7h6v7" /></Icon>; }
function PinIcon() { return <Icon><circle cx="12" cy="11" r="3" /><path d="M20 11c0 5-8 10-8 10S4 16 4 11a8 8 0 1 1 16 0Z" /></Icon>; }
function PlusIcon() { return <Icon><path d="M12 5v14M5 12h14" /></Icon>; }
function GroupsIcon() { return <Icon><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></Icon>; }
function WrenchIcon() { return <Icon><path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-8.4 8.4-2.1-2.1a4 4 0 0 0 5 5l8.4-8.4Z" /><path d="m13 11 8 8-2 2-8-8" /></Icon>; }
function SearchIcon() { return <Icon><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></Icon>; }
function MessageIcon() { return <Icon><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /></Icon>; }
function BookmarkIcon() { return <Icon><path d="M6 3h12v18l-6-4-6 4z" /></Icon>; }
function ArrowIcon() { return <Icon><path d="m9 18 6-6-6-6" /></Icon>; }
function CheckIcon() { return <Icon><path d="m5 12 4 4L19 6" /></Icon>; }
function LockIcon() { return <Icon><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></Icon>; }
function MailIcon() { return <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>; }
function UserIcon() { return <Icon><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Icon>; }
function LogoutIcon() { return <Icon><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></Icon>; }
