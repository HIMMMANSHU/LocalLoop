"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, ReactNode, useEffect, useState } from "react";
import { useLocalLoop } from "@/components/LocalLoopProvider";
import { Brand, FormInput, InlineError } from "@/components/ui/primitives";
import { CheckIcon, LockIcon, MailIcon, PinIcon, UserIcon } from "@/components/ui/icons";
import { validateLoginForm, validateSignupForm } from "@/lib/validation";

type AuthMode = "login" | "signup";

export function AuthPage({ mode = "login" }: { mode?: AuthMode }) {
  const router = useRouter();
  const { user, hasHydrated, login, signup } = useLocalLoop();
  const [error, setError] = useState("");
  const isLogin = mode === "login";

  useEffect(() => {
    if (hasHydrated && user) router.replace("/home");
  }, [hasHydrated, user, router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);

    if (isLogin) {
      const validation = validateLoginForm(form);
      if (!validation.ok) return setError(validation.error);
      const result = login(validation.value);
      if (!result.ok) setError(result.error);
      return;
    }

    const validation = validateSignupForm(form);
    if (!validation.ok) return setError(validation.error);
    signup(validation.value);
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_14%_12%,rgba(23,79,170,0.12),transparent_28%),linear-gradient(135deg,#f9fbff,#eef4ff)] p-5">
      <div className="mx-auto mb-6 w-[min(1060px,100%)] pt-4">
        <Brand href="/" />
      </div>
      <div className="mx-auto grid w-[min(1060px,100%)] overflow-hidden rounded-[32px] bg-white shadow-local lg:grid-cols-[1fr_430px]">
        <section className="bg-brand-900 p-8 text-white md:p-12">
          <Eyebrow>Your trusted local network</Eyebrow>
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

          <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
            {!isLogin ? <FormInput name="name" label="Full name" placeholder="Harsh Sharma" icon={<UserIcon />} autoComplete="name" /> : null}
            <FormInput name="email" label="Email" type="email" placeholder="hello@localloop.in" icon={<MailIcon />} autoComplete="email" />
            <FormInput name="password" label="Password" type="password" placeholder={isLogin ? "local123" : "Create a password"} icon={<LockIcon />} autoComplete={isLogin ? "current-password" : "new-password"} />
            {!isLogin ? <FormInput name="locality" label="Locality" placeholder="Bandra" icon={<PinIcon />} autoComplete="address-level2" /> : null}
            <InlineError message={error} />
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

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-100">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      {children}
    </div>
  );
}

function Proof({ icon, title, copy }: { icon: ReactNode; title: string; copy: string }) {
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
