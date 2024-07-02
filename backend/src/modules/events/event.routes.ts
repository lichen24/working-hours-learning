import { Router } from "express"
import { eventController } from "./event.controller"
import validator from "../../middleware/validator"
import { eventValidator } from "./event.validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const eventRouter = Router()

// TODO: Add PUT and DELETE

// Route to create an event
eventRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.createEventValidation),
  eventController.createEvent
)
/*
// Route to update an event
eventRouter.put(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.updateEventValidation),
  eventController.updateEvent
)

// Route to delete an event
eventRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSome,
  validator(eventValidator.deleteEventValidation),
  eventController.deleteEvent
)
*/
// Route to get all events
eventRouter.get("/", eventController.getEvents)
