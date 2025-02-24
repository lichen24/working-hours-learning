import { Router } from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { eventController } from "./event.controller"
import { eventValidator } from "./event.validator"

export const eventRouter = Router()

// Route to get all events
eventRouter.get("/", eventController.getEvents)

// Route to get all event types
eventRouter.get("/event_types", eventController.getEventTypes)

// Route to create an event
eventRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.createEventValidator),
  eventController.createEvent
)

// Route to create a new event type
eventRouter.post(
  "/event-type",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.createEventTypeValidator),
  eventController.createEventType
)

// Route to update an event
eventRouter.put(
  "/:eventId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.updateEventValidator),
  eventController.updateEvent
)

// Route to delete an event
eventRouter.delete(
  "/:eventId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.deleteEventValidator),
  eventController.deleteEvent
)
