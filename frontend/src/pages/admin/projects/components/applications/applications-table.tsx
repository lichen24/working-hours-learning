import type { PaginationFilter } from "@/types/pagination/response.ts"
import type { ProjectType } from "@/types/project/enums"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useMemo, useState } from "react"
import { AdminTable } from "../../../components/admin-table"
import { ProjectControls } from "../project-controls"
import { ApplicationContents } from "./application-contents"

export const ApplicationsTable = () => {
  const search = useSearch({ from: "/admin/projects/applications/" })
  const navigate = useNavigate()
  const { page = 1, take = 10, name, type } = search
  const [count, setCount] = useState<number>(0)

  // Build filter object from URL params
  const filter: PaginationFilter = useMemo(() => {
    const filterObj: PaginationFilter = {
      ...(name && { name }),
      ...(type?.length && { type }),
    }
    return filterObj
  }, [name, type])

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
    { title: "Technologies" },
    { title: "Language" },
    { title: "Number of applications" },
    { title: "Project Type" },
    { title: "Project status" },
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
        />
      }
      contents={
        <ApplicationContents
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
