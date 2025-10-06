import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { AdminTable } from "../../components/admin-table"
import { useEffect, useState } from "react"
import { EventTableContent } from "./event-table-content"
import { TableControls } from "./event-table-controls"
import { PaginationFilter } from "@/types/pagination/response.ts"
import { eventAPI } from "@/services/API/event.ts"
import { EventStatus } from "@/types/event/enums.ts"

const eventQuery = (
  offset: number,
  take: number,
  filters: PaginationFilter
) => ({
  queryKey: ["events", offset, take, filters],
  queryFn: () => eventAPI.getAll(offset, take, filters),
  placeholderData: keepPreviousData,
})

export const EventTable = () => {
  const navigate = useNavigate()
  const search = useSearch({ strict: false })
  const { page = 1, take = 10 } = search

  const [filter, setFilter] = useState<PaginationFilter>({
    status: EventStatus.UPCOMING,
  })
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const offset = (Number(page) - 1) * take

  const { data: eventResponse, refetch } = useQuery(
    eventQuery(offset, take, filter)
  )
  const events = eventResponse?.data ?? []
  const count = eventResponse?.count ?? 0

  // Reset to page 1 on filter change
  useEffect(() => {
    navigate({ to: ".", search: { ...search, page: 1 } })
  }, [filter])

  const handleSort = (header: string) => {
    let sortBy: string
    if (header === "Title") sortBy = "name"
    else if (header === "Type") sortBy = "type"

    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    setFilter((prev) => ({
      ...prev,
      sortBy,
      orderBy: newSortDir,
    }))
    navigate({ to: ".", search: { page: 1 } })
  }

  // Table headers
  const headers = [
    { title: "No" },
    { title: "Title", icon: true },
    { title: "Type", icon: true },
    { title: "Description" },
    { title: "Start Time" },
    { title: "End Time" },
    { title: "Total Hours" },
    { title: "Action" },
  ]

  return (
    <AdminTable
      headers={headers}
      contents={
        <EventTableContent
          filter={filter}
          events={events}
          fetchEvents={refetch}
        />
      }
      controls={<TableControls filter={filter} setFilter={setFilter} />}
      pagination={{ take, count, offset }}
      onSort={handleSort}
    />
  )
}
