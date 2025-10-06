import { PaginationFilter } from "@/types/pagination/response.ts"
import { ProjectStatus } from "@/types/project/enums"
import { useSearch } from "@tanstack/react-router"
import { useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { ProjectContents } from "./project-contents"
import { ProjectControls } from "./project-controls"
import { ProjectStatusDropdown } from "./project-status-dropdown"

export const ProjectTable = () => {
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search
  const offset = (Number(page) - 1) * take
  const [count, setCount] = useState<number>(0)
  const [selectedStatuses, setSelectedStatuses] = useState<ProjectStatus[]>([])
  const [filter, setFilter] = useState<PaginationFilter>({})

  const handleStatusSelect = (statuses: ProjectStatus[]) => {
    setSelectedStatuses(statuses)
    setFilter((prev) => ({
      ...prev,
      status: statuses.length > 0 ? statuses : undefined,
    }))
  }

  const headers = [
    { title: "No" },
    { title: "Name" },
    { title: "Scrum Master" },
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
      controls={
        <ProjectControls
          setFilter={setFilter}
          statusDropdown={
            <ProjectStatusDropdown
              selected={selectedStatuses}
              onSelect={handleStatusSelect}
            />
          }
        />
      }
      contents={
        <ProjectContents
          offset={offset}
          take={take}
          filter={filter}
          setCount={setCount}
        />
      }
      pagination={{
        offset,
        take,
        count,
      }}
    />
  )
}
