import { demoAccount, initialPosts } from "@/data/localData";

const storageKeys = {
  account: "localloop_account",
  session: "localloop_session"
};

export function getInitialSession() {
  if (typeof window === "undefined") return null;
  return readJson(storageKeys.session);
}

export function signupLocalAccount({ name, email, password, locality }) {
  const user = {
    name,
    email,
    password,
    locality,
    initials: getInitials(name)
  };

  localStorage.setItem(storageKeys.account, JSON.stringify(user));
  return withoutPassword(user);
}

export function loginLocalAccount({ email, password }) {
  const savedAccount = readJson(storageKeys.account);
  const candidate = [demoAccount, savedAccount].find(
    (account) => account?.email?.toLowerCase() === email.toLowerCase() && account.password === password
  );

  if (!candidate) return null;
  const session = withoutPassword(candidate);
  localStorage.setItem(storageKeys.session, JSON.stringify(session));
  return session;
}

export function persistSession(user) {
  localStorage.setItem(storageKeys.session, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(storageKeys.session);
}

export function createLocalPost({ title, body, category, landmark, user }) {
  return {
    id: Date.now(),
    author: user?.name || "Local neighbor",
    initials: user?.initials || getInitials(user?.name || "Local neighbor"),
    time: `Just now · ${landmark || user?.locality || "Nearby"}`,
    category,
    tone: category === "Help" ? "green" : category === "Update" ? "red" : category === "Nearby" ? "amber" : "blue",
    title,
    body
  };
}

export function getSeedPosts() {
  return initialPosts;
}

export function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function withoutPassword(account) {
  const { password, ...safeAccount } = account;
  return safeAccount;
}
