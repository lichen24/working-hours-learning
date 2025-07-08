import { AdminTable } from "../../components/admin-table"
import { ProjectContents } from "./project-contents"
import { ProjectControls } from "./project-controls"

export const ProjectTable = () => {
  const headers = [
    { title: "No" },
    { title: "Name" },
    { title: "Project Manager" },
    { title: "Members" },
    { title: "Language" },
    { title: "Position" },
    { title: "Project Type" },
    { title: "Status" },
    { title: "Action" },
  ]

  return (
    <AdminTable
      headers={headers}
      controls={<ProjectControls />}
      contents={<ProjectContents />}
    />
  )
}
