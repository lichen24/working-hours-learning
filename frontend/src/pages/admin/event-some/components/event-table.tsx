import { keepPreviousData, useQuery } from "@tanstack/react-query"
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
  queryFn: () => eventAPI.getPaginated(offset, take, filters),
  placeholderData: keepPreviousData,
})

export const EventTable = () => {
  const [offset, setOffset] = useState<number>(0)
  const [take, setTake] = useState<number>(10)
  const [filter, setFilter] = useState<PaginationFilter>({
    status: EventStatus.UPCOMING,
  })
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const { data: eventResponse, refetch } = useQuery(
    eventQuery(offset, take, filter)
  )
  const events = eventResponse?.data ?? []
  const count = eventResponse?.count ?? 0

  // Change offset to 0 on tab/filter/take change
  useEffect(() => {
    setOffset(0)
  }, [filter, take])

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
      controls={
        <TableControls
          setTake={setTake}
          filter={filter}
          setFilter={setFilter}
        />
      }
      pagination={{ offset, take, count, setOffset }}
      onSort={handleSort}
    />
  )
}
