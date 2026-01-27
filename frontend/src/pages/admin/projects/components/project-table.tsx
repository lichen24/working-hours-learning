import type { PaginationFilter } from "@/types/pagination/response.ts"
import type { ProjectStatus, ProjectType } from "@/types/project/enums"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useMemo, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { ProjectContents } from "./project-contents"
import { ProjectControls } from "./project-controls"
import { ProjectStatusDropdown } from "./project-status-dropdown"

export const ProjectTable = () => {
  const search = useSearch({ from: "/admin/projects/" })
  const navigate = useNavigate()
  const { page = 1, take = 10, name, status, type } = search
  const [count, setCount] = useState<number>(0)

  // Build filter object from URL params
  const filter: PaginationFilter = useMemo(() => {
    const filterObj: PaginationFilter = {
      ...(name && { name }),
      ...(status?.length && { status }),
      ...(type?.length && { type }),
    }
    return filterObj
  }, [name, status, type])

  const handleStatusSelect = (statuses: ProjectStatus[]) => {
    navigate({
      to: ".",
      search: {
        ...search,
        status: statuses.length > 0 ? statuses : undefined,
        page: 1, // Reset to first page when filtering
      },
    })
  }

  const handleTypeSelect = (selectedType: ProjectType | null) => {
    navigate({
      to: ".",
      search: {
        ...search,
        type: selectedType ? [selectedType] : undefined,
        page: 1,
      },
    })
  }

  const handleSearch = (query: string) => {
    navigate({
      to: ".",
      search: {
        ...search,
        name: query || undefined,
        page: 1,
      },
    })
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
          selectedType={type?.[0] ?? null}
          onTypeSelect={handleTypeSelect}
          onSearch={handleSearch}
          searchValue={name ?? ""}
          statusDropdown={
            <ProjectStatusDropdown
              selected={status ?? []}
              onSelect={handleStatusSelect}
            />
          }
        />
      }
      contents={
        <ProjectContents
          page={page}
          take={take}
          filter={filter}
          setCount={setCount}
        />
      }
      pagination={{
        page,
        take,
        count,
      }}
    />
  )
}
