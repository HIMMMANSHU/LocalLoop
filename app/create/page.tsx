import { ProtectedAppShell } from "@/components/AppShell";
import { CreatePostPage } from "@/components/pages/CreatePostPage";

export default function Page() {
  return (
    <ProtectedAppShell>
      <CreatePostPage />
    </ProtectedAppShell>
  );
}
