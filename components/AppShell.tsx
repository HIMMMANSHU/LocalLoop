"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocalLoop } from "@/components/LocalLoopProvider";
import { ButtonLink, Brand } from "@/components/ui/primitives";
import { GroupsIcon, HomeIcon, LogoutIcon, PinIcon, PlusIcon, WrenchIcon } from "@/components/ui/icons";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import type { ChildrenProps, NavItem as NavItemType } from "@/types/localLoop";

const navItems: NavItemType[] = [
  { href: "/home", label: "Home", icon: HomeIcon },
  { href: "/nearby", label: "Nearby", icon: PinIcon },
  { href: "/create", label: "Create", icon: PlusIcon },
  { href: "/groups", label: "Groups", icon: GroupsIcon },
  { href: "/services", label: "Services", icon: WrenchIcon }
];

export function ProtectedAppShell({ children }: ChildrenProps) {
  const pathname = usePathname();
  const { logout } = useLocalLoop();
  const { hasHydrated, user } = useRequireAuth();

  if (!hasHydrated) {
    return <div className="grid min-h-screen place-items-center bg-local-canvas text-sm font-bold text-local-muted">Loading LocalLoop…</div>;
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-local-canvas">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-local-line bg-white p-6 lg:block">
        <Brand href="/home" />
        <nav className="mt-10 space-y-2" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavItem key={item.href} item={item} active={pathname === item.href} />
          ))}
        </nav>
        <button type="button" onClick={logout} className="absolute bottom-6 left-6 right-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 font-bold text-slate-600 hover:bg-red-50 hover:text-red-700">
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
              <button type="button" onClick={logout} className="hidden rounded-xl border border-local-line bg-white px-4 py-3 text-sm font-bold text-local-muted hover:text-red-700 sm:inline-flex">
                Logout
              </button>
              <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-100 font-extrabold text-brand-700" aria-label={`${user.name} profile`}>
                {user.initials}
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-[min(1180px,100%)] px-5 py-7 pb-24 lg:px-8 lg:pb-7">{children}</main>

        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-local-line bg-white lg:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`flex flex-col items-center gap-1 px-2 py-3 text-[11px] font-bold ${active ? "text-brand-700" : "text-local-muted"}`}>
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

function NavItem({ item, active }: { item: NavItemType; active: boolean }) {
  const Icon = item.icon;
  return (
    <Link href={item.href} aria-current={active ? "page" : undefined} className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 font-bold ${active ? "bg-brand-100 text-brand-700" : "text-local-muted hover:bg-slate-100 hover:text-local-ink"}`}>
      <Icon />
      {item.label}
    </Link>
  );
}
