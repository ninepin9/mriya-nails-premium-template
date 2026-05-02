import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { getSiteContent } from "@/lib/content";

export default async function AdminPage() {
  const content = await getSiteContent();
  return <AdminDashboard initialContent={content} />;
}
