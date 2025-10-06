import { courseAPI } from "@/services/API/course"
import { AdminTable } from "../../components/admin-table"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useSearch } from "@tanstack/react-router"
import { CourseContents } from "./course-table-contents"
import { TableControls } from "./course-table-controls"
import { useState } from "react"
import { PaginationFilter } from "@/types/pagination/response.ts"

export const CourseTable = () => {
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search

  const [filter, setFilter] = useState<PaginationFilter>({})

  const offset = (Number(page) - 1) * take

  const { data: coursesResponse } = useQuery({
    queryKey: ["course", offset, take, filter],
    queryFn: () => courseAPI.getAll(offset, take, filter),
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
      pagination={{ take, count, offset }}
    ></AdminTable>
  )
}
