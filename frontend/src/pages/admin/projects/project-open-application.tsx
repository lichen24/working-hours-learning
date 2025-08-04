import { Breadcrumbs } from "@/components/breadcrumbs"
import { AdminLayout } from "@/layouts/admin"
import { Route } from "@/routes/admin/projects/applications/$projectId"
import { AdminHeader } from "../components/admin-header"
import { ProjectApplicationTable } from "./components/applications/project/project-application-table"

export const ProjectOpenApplications = () => {
  const { project } = Route.useLoaderData()
  return (
    <AdminLayout>
      <AdminHeader title={`Open Applications: ${project?.name}`} />
      <Breadcrumbs
        firstSegment="Projects"
        previousSegment="Open Applications"
        currentSegment={project.name}
        mb="1%"
      />

      <ProjectApplicationTable projectId={project.id} />
    </AdminLayout>
  )
}
