import { Router } from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { eventController } from "./event.controller"
import { eventValidator } from "./event.validator"

export const eventRouter = Router()

// Fetch all events
eventRouter.get(
  "/",
  validator(eventValidator.getPaginatedEventsValidator),
  eventController.getEvents
)

// Fetch all event types
eventRouter.get("/event-types", eventController.getEventTypes)

// Create a new event
eventRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.createEventValidator),
  eventController.createEvent
)

// Create a new event type
eventRouter.post(
  "/event-type",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.createEventTypeValidator),
  eventController.createEventType
)

// Update an event by ID
eventRouter.put(
  "/:eventId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.updateEventValidator),
  eventController.updateEventById
)

// Delete an event by ID
eventRouter.delete(
  "/:eventId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.deleteEventValidator),
  eventController.deleteEventById
)
