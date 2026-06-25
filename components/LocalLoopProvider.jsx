"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearSession,
  createLocalPost,
  getInitialSession,
  getSeedPosts,
  loginLocalAccount,
  persistSession,
  signupLocalAccount
} from "@/lib/backend";

const LocalLoopContext = createContext(null);

export function LocalLoopProvider({ children }) {
  const router = useRouter();
  const [hasHydrated, setHasHydrated] = useState(false);
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState(getSeedPosts);
  const [savedPosts, setSavedPosts] = useState([]);
  const [joinedGroups, setJoinedGroups] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setUser(getInitialSession());
    setHasHydrated(true);
  }, []);

  function showToast(message) {
    setToast(message);
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => setToast(""), 2600);
  }

  function login(credentials) {
    const session = loginLocalAccount(credentials);
    if (!session) return { ok: false, error: "Please check your email and password." };
    setUser(session);
    showToast(`Welcome back, ${session.name.split(" ")[0]}!`);
    router.push("/home");
    return { ok: true };
  }

  function signup(details) {
    const session = signupLocalAccount(details);
    persistSession(session);
    setUser(session);
    showToast("Your LocalLoop account is ready.");
    router.push("/home");
    return { ok: true };
  }

  function logout() {
    clearSession();
    setUser(null);
    showToast("You’ve been logged out.");
    router.push("/login");
  }

  function createPost(formValues) {
    const post = createLocalPost({ ...formValues, user });
    setPosts((current) => [post, ...current]);
    showToast("Posted to your local feed.");
    router.push("/home");
  }

  function toggleSaved(postId) {
    setSavedPosts((current) => {
      const exists = current.includes(postId);
      showToast(exists ? "Removed from saved posts." : "Saved for later.");
      return exists ? current.filter((id) => id !== postId) : [...current, postId];
    });
  }

  function toggleGroup(name) {
    setJoinedGroups((current) => {
      const exists = current.includes(name);
      showToast(exists ? `Left ${name}.` : `Joined ${name}.`);
      return exists ? current.filter((item) => item !== name) : [...current, name];
    });
  }

  const value = useMemo(
    () => ({
      hasHydrated,
      user,
      posts,
      savedPosts,
      joinedGroups,
      toast,
      login,
      signup,
      logout,
      createPost,
      toggleSaved,
      toggleGroup,
      showToast
    }),
    [hasHydrated, user, posts, savedPosts, joinedGroups, toast]
  );

  return (
    <LocalLoopContext.Provider value={value}>
      {children}
      <Toast message={toast} />
    </LocalLoopContext.Provider>
  );
}

export function useLocalLoop() {
  const context = useContext(LocalLoopContext);
  if (!context) throw new Error("useLocalLoop must be used inside LocalLoopProvider");
  return context;
}

function Toast({ message }) {
  return (
    <div className="fixed bottom-5 right-5 z-50" aria-live="polite">
      {message ? (
        <div className="rounded-2xl bg-local-ink px-5 py-3 text-sm font-bold text-white shadow-local">
          {message}
        </div>
      ) : null}
    </div>
  );
}
