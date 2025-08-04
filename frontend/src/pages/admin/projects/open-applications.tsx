import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/layouts/admin"
import { AdminHeader } from "../components/admin-header"
import { ApplicationsTable } from "./components/applications/applications-table"

export const OpenApplications = () => {
  return (
    <AdminLayout>
      <AdminHeader title="Open Applications" />
      <Breadcrumbs
        previousSegment="Projects"
        currentSegment="Open Applications"
        mb="1%"
      />

      <ApplicationsTable />
    </AdminLayout>
  )
}
