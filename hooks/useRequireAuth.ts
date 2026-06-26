"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLocalLoop } from "@/components/LocalLoopProvider";

export function useRequireAuth() {
  const router = useRouter();
  const { hasHydrated, user } = useLocalLoop();

  useEffect(() => {
    if (hasHydrated && !user) router.replace("/login");
  }, [hasHydrated, router, user]);

  return { hasHydrated, user };
}
