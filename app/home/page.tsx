import { ProtectedAppShell } from "@/components/AppShell";
import { HomePage } from "@/components/pages/HomePage";

export default function Page() {
  return (
    <ProtectedAppShell>
      <HomePage />
    </ProtectedAppShell>
  );
}
