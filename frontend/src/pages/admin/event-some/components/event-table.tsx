import { eventAPI } from "@/services/API/event.ts"
import { EventStatus } from "@/types/event/enums.ts"
import type { PaginationFilter } from "@/types/pagination/response.ts"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { useNavigate, useSearch } from "@tanstack/react-router"
import { useCallback, useMemo, useState } from "react"
import { AdminTable } from "../../components/admin-table"
import { EventTableContent } from "./event-table-content"
import { TableControls } from "./event-table-controls"

const eventQuery = (page: number, take: number, filters: PaginationFilter) => ({
  queryKey: ["events", page, take, filters],
  queryFn: () => eventAPI.getAll({ page, take, ...filters }),
  placeholderData: keepPreviousData,
})

export const EventTable = () => {
  const navigate = useNavigate()
  const search = useSearch({ from: "/admin/eventsNsome" })
  const {
    page = 1,
    take = 10,
    name,
    status = EventStatus.UPCOMING,
    sortBy,
    orderBy,
  } = search

  const filter = useMemo(
    () => ({
      ...(name && { name }),
      ...(status && { status }),
      ...(sortBy && { sortBy }),
      ...(orderBy && { orderBy }),
    }),
    [name, status, sortBy, orderBy]
  )

  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const { data: eventResponse, refetch } = useQuery(
    eventQuery(Number(page), take, filter)
  )
  const events = eventResponse?.data ?? []
  const count = eventResponse?.count ?? 0

  const handleSort = (header: string) => {
    let newSortBy: string
    if (header === "Title") newSortBy = "name"
    else if (header === "Type") newSortBy = "type"
    else return

    const newSortDir = sortDir === "asc" ? "desc" : "asc"
    setSortDir(newSortDir)
    navigate({
      to: ".",
      search: { ...search, sortBy: newSortBy, orderBy: newSortDir, page: 1 },
    })
  }

  const handleStatusChange = useCallback(
    (newStatus: EventStatus) => {
      navigate({ to: ".", search: { ...search, status: newStatus, page: 1 } })
    },
    [navigate, search]
  )

  const handleSearch = useCallback(
    (searchName: string | undefined) => {
      navigate({ to: ".", search: { ...search, name: searchName, page: 1 } })
    },
    [navigate, search]
  )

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
          status={status}
          searchValue={name}
          onStatusChange={handleStatusChange}
          onSearch={handleSearch}
        />
      }
      pagination={{ take, count, page: Number(page) }}
      onSort={handleSort}
    />
  )
}
