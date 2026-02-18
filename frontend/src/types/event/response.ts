import type { Pagination } from "@/types/pagination/response.ts"

export interface Event {
  id: string
  title: string
  description: string
  eventTypeId: string
  eventType: EventType
  location: string | null
  startDate: Date
  endDate: Date | null
  createdAt: Date
  updatedAt: Date
}

export interface EventType {
  id: string
  name: string
  image: string | null
}

export interface PaginatedEvents extends Pagination<Event> {}
