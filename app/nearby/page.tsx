import { ProtectedAppShell } from "@/components/AppShell";
import { NearbyPage } from "@/components/pages/NearbyPage";

export default function Page() {
  return (
    <ProtectedAppShell>
      <NearbyPage />
    </ProtectedAppShell>
  );
}
