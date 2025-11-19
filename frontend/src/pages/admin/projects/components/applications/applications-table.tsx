import type { PaginationFilter } from "@/types/pagination/response.ts"
import { useSearch } from "@tanstack/react-router"
import { useState } from "react"
import { AdminTable } from "../../../components/admin-table"
import { ProjectControls } from "../project-controls"
import { ApplicationContents } from "./application-contents"

export const ApplicationsTable = () => {
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search
  const [count, setCount] = useState<number>(0)
  const [filter, setFilter] = useState<PaginationFilter>({})

  const headers = [
    { title: "No" },
    { title: "Name" },
    { title: "Scrum Master" },
    { title: "Technology" },
    { title: "Language" },
    { title: "Applications Amount" },
    { title: "Project Type" },
    { title: "Project status" },
  ]

  return (
    <AdminTable
      headers={headers}
      controls={<ProjectControls setFilter={setFilter} />}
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
