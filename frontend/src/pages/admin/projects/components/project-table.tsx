import { useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { ProjectContents } from "./project-contents"
import { ProjectControls } from "./project-controls"
import { PaginationFilter } from "@/types/pagination/response.ts"

export const ProjectTable = () => {
  const [offset, setOffset] = useState<number>(0)
  const [take, setTake] = useState<number>(10)
  const [count, setCount] = useState<number>(0)
  const [filter, setFilter] = useState<PaginationFilter>({})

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
      controls={<ProjectControls setTake={setTake} setFilter={setFilter} />}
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
        setOffset,
      }}
    />
  )
}
