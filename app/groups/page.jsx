import { GroupsPage, ProtectedAppShell } from "@/components/LocalLoopApp";

export default function Page() {
  return (
    <ProtectedAppShell>
      <GroupsPage />
    </ProtectedAppShell>
  );
}
