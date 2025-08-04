import { PaginationFilter } from "@/types/pagination/response.ts"
import { useState } from "react"
import { AdminTable } from "../../../components/admin-table"
import { ProjectControls } from "../project-controls"
import { ApplicationContents } from "./application-contents"

export const ApplicationsTable = () => {
  const [offset, setOffset] = useState<number>(0)
  const [take, setTake] = useState<number>(10)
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
      controls={<ProjectControls setTake={setTake} setFilter={setFilter} />}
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
        setOffset,
      }}
    />
  )
}
