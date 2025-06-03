import {
  EventCreatePayload,
  EventTypeCreatePayload,
  EventUpdatePayload,
} from "@/types/event/request"
import { Event, EventType } from "@/types/event/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all events
const getAll = async () =>
  await API.get<Event[]>("/api/v1/event")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch all events:", error)
      throw error
    })

// Fetch all event types
const getAllTypes = async () =>
  await API.get<EventType[]>("/api/v1/event/event-types")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch event types:", error)
      throw error
    })

// Create a new event
const create = async (eventData: EventCreatePayload) =>
  await API.post<void>("/api/v1/event", eventData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create event:", error)
      throw error
    })

// Create a new event type
const createType = async (typeData: EventTypeCreatePayload) =>
  await API.post<void>("/api/v1/event/event-type", typeData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create event type:", error)
      throw error
    })

// Update an event by ID
const updateById = async (
  eventId: string,
  eventData: Partial<EventUpdatePayload>
) =>
  await API.put<void>(`/api/v1/event/${safePathParam(eventId)}`, eventData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to update event with ID '${eventId}':`, error)
      throw error
    })

// Delete an event by ID
const deleteById = async (eventId: string) =>
  await API.delete<void>(`/api/v1/event/${safePathParam(eventId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(`Failed to delete event with ID '${eventId}':`, error)
      throw error
    })

export const eventAPI = {
  getAll,
  getAllTypes,
  create,
  createType,
  updateById,
  deleteById,
}
