import { createFileRoute } from "@tanstack/react-router";
import { AdminContentManager } from "@/components/admin/AdminContentManager";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Content Management — NTC R&D Hub" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  return <AdminContentManager />;
}
