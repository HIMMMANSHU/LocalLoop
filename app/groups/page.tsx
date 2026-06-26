import { ProtectedAppShell } from "@/components/AppShell";
import { GroupsPage } from "@/components/pages/GroupsPage";

export default function Page() {
  return (
    <ProtectedAppShell>
      <GroupsPage />
    </ProtectedAppShell>
  );
}
