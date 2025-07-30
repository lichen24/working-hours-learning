import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "../components/admin-header"
import { ApplicationsTable } from "./components/applications/applications-table"

export const ProjectsOpenApplications = () => {
  return (
    <AdminLayout>
      <AdminHeader title="Open Applications" />
      <ApplicationsTable />
    </AdminLayout>
  )
}
