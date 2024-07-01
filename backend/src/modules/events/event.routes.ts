import { Router } from "express"
import { eventController } from "./event.controller"

export const eventRouter = Router()

// TODO: Add PUT, GET by ID and DELETE
// Get all events
eventRouter.get("/all", eventController.getEvents)

// Create an event
eventRouter.post("/", eventController.createEvent)
