import { AdminTable } from "@/pages/admin/components/admin-table"
import { applicationAPI } from "@/services/API/application"
import { ApplicationStatus } from "@/types/application/enums"
import { ApplicationsPaginated } from "@/types/application/response"
import { PaginationFilter } from "@/types/pagination/response"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { ProjectApplicationContents } from "./project-application-contents"
import { ProjectApplicationControls } from "./project-application-controls"

const applicationQuery = (
  offset: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["applications", offset, take, filters],
  queryFn: () => applicationAPI.getAll(offset, take, filters),
  placeholderData: keepPreviousData,
})

interface Project {
  projectId: string
}

export const ProjectApplicationTable = ({ projectId }: Project) => {
  const navigate = useNavigate()
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search
  const offset = (Number(page) - 1) * take
  const [filter, setFilter] = useState<PaginationFilter>({
    status: ApplicationStatus.OPEN,
    project: projectId,
  })
  const { data: applicationResponse } = useQuery<ApplicationsPaginated>(
    applicationQuery(offset, take, filter)
  )
  const applications = applicationResponse?.applications ?? []
  const count = applicationResponse?.countOfApplication ?? 0
  const declined = filter.status === ApplicationStatus.REJECTED
  const accepted = filter.status === ApplicationStatus.ACCEPTED
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const sortBy = (header: string) => {
    let sortBy: string
    if (header === "Priority") sortBy = "priority"
    else if (header === "Applied on") sortBy = "appliedAt"
    else if (header === "Role") sortBy = "roleId"

    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    setFilter((prev) => ({
      ...prev,
      sortBy,
      orderBy: newSortDir,
    }))
    navigate({ to: ".", search: { page: 1 } })
  }

  // Reset to page 1 if filter changes
  useEffect(() => {
    navigate({ to: ".", search: { ...search, page: 1 } })
  }, [filter])

  const headers = [
    { title: "No" },
    { title: "Name" },
    { title: "Group" },
    { title: "Track" },
    {
      title: declined ? "Declined on" : accepted ? "Accepted on" : "Applied on",
      icon: true,
    },
    { title: "Role", icon: true },
    { title: "Skills" },
    { title: "Application" },
    { title: "Priority", icon: true },
    { title: "Action" },
  ]

  return (
    <>
      <AdminTable
        headers={headers}
        controls={
          <ProjectApplicationControls filter={filter} setFilter={setFilter} />
        }
        contents={
          <ProjectApplicationContents
            applications={applications}
            filter={filter}
          />
        }
        pagination={{
          offset,
          take,
          count,
        }}
        onSort={sortBy}
      />
    </>
  )
}
