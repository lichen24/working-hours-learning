import { AdminLayout } from "@/layouts/admin"
import { ProjectTable } from "./components/project-table"
import { ProjectsHeader } from "./components/projects-header"
export const ProjectPage = () => {
  return (
    <AdminLayout>
      <ProjectsHeader />

      <ProjectTable />
    </AdminLayout>
  )
}
