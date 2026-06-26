import Link from "next/link";
import type { InputHTMLAttributes, ReactNode } from "react";
import type { Tone } from "@/types/localLoop";
import { SearchIcon } from "@/components/ui/icons";

export const toneClasses: Record<Tone, string> = {
  blue: "bg-brand-100 text-brand-700",
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700"
};

export function Brand({ href }: { href: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 font-display text-2xl font-extrabold tracking-[-0.04em] text-brand-800">
      <span className="relative h-8 w-8 rounded-xl bg-brand-700 shadow-[inset_0_-7px_12px_rgba(3,29,89,0.2)] before:absolute before:left-2 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-white after:absolute after:bottom-2 after:left-[10px] after:h-[6px] after:w-[11px] after:rounded-[7px_7px_4px_4px] after:bg-white" />
      LocalLoop
    </Link>
  );
}

export function ButtonLink({ href, children, variant = "solid" }: { href: string; children: ReactNode; variant?: "solid" | "outline" }) {
  const classes =
    variant === "outline"
      ? "border border-blue-200 bg-white text-brand-700 hover:bg-brand-50"
      : "bg-brand-700 text-white shadow-soft hover:bg-brand-800";

  return (
    <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-bold transition hover:-translate-y-0.5 ${classes}`}>
      {children}
    </Link>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <article className="rounded-3xl border border-local-line bg-white p-5 shadow-soft">{children}</article>;
}

export function Badge({ children, tone = "blue" }: { children: ReactNode; tone?: Tone }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${toneClasses[tone]}`}>{children}</span>;
}

export function PageHeader({ title, copy, action }: { title: string; copy: string; action?: ReactNode }) {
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

export function SearchBar({ value, onChange, placeholder, label = "Search" }: { value: string; onChange: (value: string) => void; placeholder: string; label?: string }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-local-muted">
        <SearchIcon />
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-12 w-full rounded-xl border border-local-line bg-white px-12 outline-none focus:border-brand-700 md:max-w-xl"
        placeholder={placeholder}
        type="search"
      />
    </label>
  );
}

export function FilterRow<T extends string>({ filters, active, onChange, label }: { filters: readonly T[]; active: T; onChange: (filter: T) => void; label: string }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={label}>
      {filters.map((filter) => (
        <button key={filter} type="button" onClick={() => onChange(filter)} aria-pressed={active === filter} className={`rounded-full px-4 py-2 text-sm font-bold ${active === filter ? "bg-brand-700 text-white" : "bg-white text-local-muted hover:text-brand-700"}`}>
          {filter}
        </button>
      ))}
    </div>
  );
}

export function FormInput({ name, label, icon, className = "", ...props }: InputHTMLAttributes<HTMLInputElement> & { name: string; label: string; icon?: ReactNode }) {
  return (
    <label className="block space-y-2 text-sm font-bold text-local-muted">
      {label}
      <span className="relative block">
        {icon ? <span className="absolute left-4 top-1/2 -translate-y-1/2 text-local-muted">{icon}</span> : null}
        <input name={name} className={`min-h-12 w-full rounded-xl border border-local-line bg-white px-4 text-local-ink outline-none focus:border-brand-700 ${icon ? "pl-12" : ""} ${className}`} {...props} />
      </span>
    </label>
  );
}

export function InlineError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
      {message}
    </p>
  );
}

export function EmptyState({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-local-line bg-white p-8 text-center">
      <h2 className="font-display text-xl font-extrabold tracking-[-0.03em]">{title}</h2>
      <p className="mt-2 text-local-muted">{copy}</p>
    </div>
  );
}
