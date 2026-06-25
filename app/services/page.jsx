import { ServicesPage, ProtectedAppShell } from "@/components/LocalLoopApp";

export default function Page() {
  return (
    <ProtectedAppShell>
      <ServicesPage />
    </ProtectedAppShell>
  );
}
