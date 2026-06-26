import { ArrowIcon, GroupsIcon, MessageIcon, PinIcon, WrenchIcon } from "@/components/ui/icons";
import { Brand, ButtonLink, Card, toneClasses } from "@/components/ui/primitives";
import type { ReactNode } from "react";
import type { Tone } from "@/types/localLoop";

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
          <ButtonLink href="/login" variant="outline">Log in</ButtonLink>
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
            <ButtonLink href="/signup">Explore your neighborhood <ArrowIcon /></ButtonLink>
            <a href="#features" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-blue-200 bg-white px-5 font-bold text-brand-700 hover:bg-brand-50">
              See how it works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-local-muted">
            <div className="flex -space-x-2" aria-hidden="true">
              {["AS", "RM", "MD", "NR"].map((initials, index) => (
                <span key={initials} className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white text-xs font-bold text-white ${["bg-blue-600", "bg-emerald-600", "bg-orange-500", "bg-purple-500"][index]}`}>
                  {initials}
                </span>
              ))}
            </div>
            Join 2,400+ neighbors already in Bandra
          </div>
        </div>

        <div className="relative min-h-[440px] overflow-hidden rounded-[36px] bg-brand-100 p-5 shadow-local" aria-label="Local community activity preview">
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

function FeatureCard({ icon, title, copy }: { icon: ReactNode; title: string; copy: string }) {
  return (
    <Card>
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700">{icon}</div>
      <h3 className="mt-5 font-display text-xl font-extrabold tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 leading-7 text-local-muted">{copy}</p>
    </Card>
  );
}

function HeroFloat({ className, icon, title, copy, tone = "blue" }: { className: string; icon: ReactNode; title: string; copy: string; tone?: Tone }) {
  return (
    <article className={`absolute max-w-[250px] rounded-3xl bg-white p-5 shadow-local ${className}`}>
      <div className={`mb-4 grid h-11 w-11 place-items-center rounded-2xl ${toneClasses[tone]}`}>{icon}</div>
      <h3 className="font-display font-extrabold tracking-[-0.03em]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-local-muted">{copy}</p>
    </article>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-700 shadow-soft">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      {children}
    </div>
  );
}
