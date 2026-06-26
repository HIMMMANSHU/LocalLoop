import { ProtectedAppShell } from "@/components/AppShell";
import { ServicesPage } from "@/components/pages/ServicesPage";

export default function Page() {
  return (
    <ProtectedAppShell>
      <ServicesPage />
    </ProtectedAppShell>
  );
}
