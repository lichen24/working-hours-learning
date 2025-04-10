import { API } from "../config"
import { Event, EventType } from "../../types/event"

// Fetch all events
export const getAllEvents = async (): Promise<Event[]> => {
  try {
    const response = await API.get<Event[]>("/api/v1/events")
    return response.data
  } catch (error: any) {
    throw new Error(
      error.response?.status === 404
        ? "No events found"
        : "Failed to fetch events."
    )
  }
}

// Create a new event
export const createEvent = async (
  /*eventData: Omit<Event, "id" | "createdAt" | "updatedAt">
): Promise<number> => {
  try {
    // Ensure the event type is valid
    if (!Object.values(EventType).includes(eventData.type as EventType)) {
      throw new Error("Invalid event type")
    }

    const response = await API.post("/api/v1/events", eventData)
    return response.status
  } catch (error: any) {
    throw new Error(
      error.response?.status === 401
        ? "Not logged in or insufficient permissions"
        : "Failed to create event."
    )
  }
}*/
  eventData: Omit<Event, "id" | "createdAt" | "updatedAt">
): Promise<number> => {
  try {
    if (
      !Object.values(EventType).includes(eventData.eventTypeId as EventType)
    ) {
      throw new Error("Invalid event type")
    }

    const response = await API.post("/api/v1/events", eventData)
    return response.status
  } catch (error: any) {
    console.error(" API Error Response:", error.response?.data)

    if (error.response) {
      const { status, data } = error.response
      if (data?.error?.issues) {
        console.error("Validation Errors:", data.error.issues)
      }
      throw new Error(
        data?.message || `Failed to create event. Status: ${status}`
      )
    } else {
      throw new Error("Failed to connect to the server.")
    }
  }
}

// Update an existing event
export const updateEvent = async (
  eventId: string,
  eventData: Partial<Event>
): Promise<number> => {
  try {
    // Ensure the event type is valid if updating type
    if (
      eventData.eventTypeId &&
      !Object.values(EventType).includes(eventData.eventTypeId as EventType)
    ) {
      throw new Error("Invalid event type")
    }

    const response = await API.put(`/api/v1/events/${eventId}`, eventData)
    return response.status
  } catch (error: any) {
    throw new Error(
      error.response?.status === 404
        ? "Event with that ID not found"
        : "Failed to update event."
    )
  }
}

// Delete an event
export const deleteEvent = async (eventId: string): Promise<number> => {
  try {
    const response = await API.delete(`/api/v1/events/${eventId}`)
    return response.status
  } catch (error: any) {
    throw new Error(
      error.response?.status === 404
        ? "Event with that ID not found"
        : "Failed to delete event."
    )
  }
}

export const eventServices = {
  getAllEvents,
  createEvent,
  updateEvent,
  deleteEvent,
}
