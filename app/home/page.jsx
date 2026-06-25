import { HomePage, ProtectedAppShell } from "@/components/LocalLoopApp";

export default function Page() {
  return (
    <ProtectedAppShell>
      <HomePage />
    </ProtectedAppShell>
  );
}
