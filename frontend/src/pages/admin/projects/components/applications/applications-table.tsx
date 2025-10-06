import { PaginationFilter } from "@/types/pagination/response.ts"
import { useSearch } from "@tanstack/react-router"
import { useState } from "react"
import { AdminTable } from "../../../components/admin-table"
import { ProjectControls } from "../project-controls"
import { ApplicationContents } from "./application-contents"

export const ApplicationsTable = () => {
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search
  const offset = (Number(page) - 1) * take
  const [count, setCount] = useState<number>(0)
  const [filter, setFilter] = useState<PaginationFilter>({})

  const headers = [
    { title: "No" },
    { title: "Name" },
    { title: "Scrum Master" },
    { title: "Technology" },
    { title: "Language" },
    { title: "Application Status" },
    { title: "Project Type" },
    { title: "Project status" },
  ]

  return (
    <AdminTable
      headers={headers}
      controls={<ProjectControls setFilter={setFilter} />}
      contents={
        <ApplicationContents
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
