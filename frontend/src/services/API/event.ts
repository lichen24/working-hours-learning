import {
  EventCreatePayload,
  EventTypeCreatePayload,
  EventUpdatePayload,
} from "@/types/event/request"
import { PaginatedEvents, EventType } from "@/types/event/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"
import { buildPaginationParams } from "@/utils/build-pagination-params.ts"

// Fetch all event types
const getAllTypes = async () => {
  try {
    const response = await API.get<EventType[]>("/api/v1/event/event-types")
    return response.data
  } catch (error) {
    console.error("Failed to fetch event types:", error)
    throw error
  }
}

// Fetch all events with pagination and filters
const getAll = async (offset?: number, take?: number, filters?: object) => {
  try {
    const params = buildPaginationParams(offset, take, filters)
    const response = await API.get<PaginatedEvents>("/api/v1/event", {
      params,
    })
    return response.data
  } catch (error) {
    console.error("Failed to fetch paginated events:", error)
    throw error
  }
}

// Create a new event
const create = async (eventData: EventCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/event", eventData)
    return response.data
  } catch (error) {
    console.error("Failed to create event:", error)
    throw error
  }
}

// Create a new event type
const createType = async (typeData: EventTypeCreatePayload) => {
  try {
    const response = await API.post<void>("/api/v1/event/event-type", typeData)
    return response.data
  } catch (error) {
    console.error("Failed to create event type:", error)
    throw error
  }
}

// Update an event by ID
const updateById = async (
  eventId: string,
  eventData: Partial<EventUpdatePayload>
) => {
  try {
    const response = await API.put<void>(
      `/api/v1/event/${safePathParam(eventId)}`,
      eventData
    )
    return response.data
  } catch (error) {
    console.error(`Failed to update event with ID '${eventId}':`, error)
    throw error
  }
}

// Delete an event by ID
const deleteById = async (eventId: string) => {
  try {
    const response = await API.delete<void>(
      `/api/v1/event/${safePathParam(eventId)}`
    )
    return response.data
  } catch (error) {
    console.error(`Failed to delete event with ID '${eventId}':`, error)
    throw error
  }
}

export const eventAPI = {
  getAllTypes,
  getAll,
  create,
  createType,
  updateById,
  deleteById,
}
