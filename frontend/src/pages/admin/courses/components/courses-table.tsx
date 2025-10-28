import { courseAPI } from "@/services/API/course"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useSearch } from "@tanstack/react-router"
import { useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { CourseContents } from "./course-table-contents"
import { TableControls } from "./course-table-controls"

export const CourseTable = () => {
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search

  const [filter, setFilter] = useState<PaginationFilter>({})

  const { data: coursesResponse } = useQuery({
    queryKey: ["course", page, take, filter],
    queryFn: () => courseAPI.getAll({ page, take, ...filter }),
    placeholderData: keepPreviousData,
  })

  const { data: participantsResponse } = useQuery({
    queryKey: ["participants"],
    queryFn: () => courseAPI.getUsersCount(),
    placeholderData: keepPreviousData,
  })

  const participants = participantsResponse ?? []
  const courses = coursesResponse?.data ?? []
  const count = coursesResponse?.count ?? 0

  const headers = [
    { title: "No" },
    { title: "Name" },
    { title: "Required minimum hours" },
    { title: "Participants" },
    { title: "Course status" },
    { title: "Action" },
  ]

  return (
    <AdminTable
      headers={headers}
      controls={<TableControls setFilter={setFilter} />}
      contents={<CourseContents participants={participants} course={courses} />}
      pagination={{ take, count, page }}
    />
  )
}
