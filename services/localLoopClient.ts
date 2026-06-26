import { demoAccount, initialPosts } from "@/data/localData";
import type { CreatePostInput, Credentials, Post, PostCategory, SignupDetails, StoredAccount, Tone, UserSession } from "@/types/localLoop";

const storageKeys = {
  account: "localloop_account",
  session: "localloop_session"
} as const;

export function getInitialSession(): UserSession | null {
  if (typeof window === "undefined") return null;
  return readJson<UserSession>(storageKeys.session);
}

export function signupLocalAccount({ name, email, password, locality }: SignupDetails): UserSession {
  const user: StoredAccount = {
    name,
    email,
    password,
    locality,
    initials: getInitials(name)
  };

  localStorage.setItem(storageKeys.account, JSON.stringify(user));
  return withoutPassword(user);
}

export function loginLocalAccount({ email, password }: Credentials): UserSession | null {
  const savedAccount = readJson<StoredAccount>(storageKeys.account);
  const normalizedEmail = email.toLowerCase();
  const candidate = [demoAccount, savedAccount].find(
    (account): account is StoredAccount => Boolean(account?.email?.toLowerCase() === normalizedEmail && account.password === password)
  );

  if (!candidate) return null;
  const session = withoutPassword(candidate);
  persistSession(session);
  return session;
}

export function persistSession(user: UserSession): void {
  localStorage.setItem(storageKeys.session, JSON.stringify(user));
}

export function clearSession(): void {
  localStorage.removeItem(storageKeys.session);
}

export function createLocalPost(input: CreatePostInput & { user: UserSession | null }): Post {
  return {
    id: Date.now(),
    author: input.user?.name || "Local neighbor",
    initials: input.user?.initials || getInitials(input.user?.name || "Local neighbor"),
    time: `Just now · ${input.landmark || input.user?.locality || "Nearby"}`,
    category: input.category,
    tone: getToneForCategory(input.category),
    title: input.title,
    body: input.body
  };
}

export function getSeedPosts(): Post[] {
  return initialPosts;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function getToneForCategory(category: PostCategory): Tone {
  if (category === "Help") return "green";
  if (category === "Update") return "red";
  if (category === "Nearby") return "amber";
  return "blue";
}

function readJson<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") as T | null;
  } catch {
    return null;
  }
}

function withoutPassword(account: StoredAccount): UserSession {
  return {
    email: account.email,
    name: account.name,
    initials: account.initials,
    locality: account.locality
  };
}
