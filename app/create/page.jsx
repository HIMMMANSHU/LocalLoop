import { CreatePostPage, ProtectedAppShell } from "@/components/LocalLoopApp";

export default function Page() {
  return (
    <ProtectedAppShell>
      <CreatePostPage />
    </ProtectedAppShell>
  );
}
