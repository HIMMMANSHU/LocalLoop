"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearSession,
  createLocalPost,
  getInitialSession,
  getSeedPosts,
  loginLocalAccount,
  signupLocalAccount
} from "@/services/localLoopClient";
import type { AuthResult, ChildrenProps, CreatePostInput, Credentials, Post, SignupDetails, UserSession } from "@/types/localLoop";

type LocalLoopContextValue = {
  hasHydrated: boolean;
  user: UserSession | null;
  posts: Post[];
  savedPosts: number[];
  joinedGroups: string[];
  toast: string;
  login: (credentials: Credentials) => AuthResult;
  signup: (details: SignupDetails) => AuthResult;
  logout: () => void;
  createPost: (formValues: CreatePostInput) => void;
  toggleSaved: (postId: number) => void;
  toggleGroup: (name: string) => void;
  showToast: (message: string) => void;
};

const LocalLoopContext = createContext<LocalLoopContextValue | null>(null);

export function LocalLoopProvider({ children }: ChildrenProps) {
  const router = useRouter();
  const toastTimeoutRef = useRef<number | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [user, setUser] = useState<UserSession | null>(null);
  const [posts, setPosts] = useState<Post[]>(getSeedPosts);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setUser(getInitialSession());
    setHasHydrated(true);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = window.setTimeout(() => setToast(""), 2600);
  }, []);

  const login = useCallback(
    (credentials: Credentials): AuthResult => {
      const session = loginLocalAccount(credentials);
      if (!session) return { ok: false, error: "Please check your email and password." };
      setUser(session);
      showToast(`Welcome back, ${session.name.split(" ")[0]}!`);
      router.push("/home");
      return { ok: true };
    },
    [router, showToast]
  );

  const signup = useCallback(
    (details: SignupDetails): AuthResult => {
      const session = signupLocalAccount(details);
      setUser(session);
      showToast("Your LocalLoop account is ready.");
      router.push("/home");
      return { ok: true };
    },
    [router, showToast]
  );

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    showToast("You’ve been logged out.");
    router.push("/login");
  }, [router, showToast]);

  const createPost = useCallback(
    (formValues: CreatePostInput) => {
      const post = createLocalPost({ ...formValues, user });
      setPosts((current) => [post, ...current]);
      showToast("Posted to your local feed.");
      router.push("/home");
    },
    [router, showToast, user]
  );

  const toggleSaved = useCallback(
    (postId: number) => {
      setSavedPosts((current) => {
        const exists = current.includes(postId);
        showToast(exists ? "Removed from saved posts." : "Saved for later.");
        return exists ? current.filter((id) => id !== postId) : [...current, postId];
      });
    },
    [showToast]
  );

  const toggleGroup = useCallback(
    (name: string) => {
      setJoinedGroups((current) => {
        const exists = current.includes(name);
        showToast(exists ? `Left ${name}.` : `Joined ${name}.`);
        return exists ? current.filter((item) => item !== name) : [...current, name];
      });
    },
    [showToast]
  );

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
    [hasHydrated, user, posts, savedPosts, joinedGroups, toast, login, signup, logout, createPost, toggleSaved, toggleGroup, showToast]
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

function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-5 right-5 z-50" aria-live="polite" aria-atomic="true">
      {message ? (
        <div className="rounded-2xl bg-local-ink px-5 py-3 text-sm font-bold text-white shadow-local">
          {message}
        </div>
      ) : null}
    </div>
  );
}
