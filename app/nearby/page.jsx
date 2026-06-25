import { NearbyPage, ProtectedAppShell } from "@/components/LocalLoopApp";

export default function Page() {
  return (
    <ProtectedAppShell>
      <NearbyPage />
    </ProtectedAppShell>
  );
}
