import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { eventService } from "./event.service"
import { eventValidator } from "./event.validator"

// Function to get all events
const getEvents = async (req: Request, res: Response) => {
  const events = await eventService.getAllEvents()

  res.status(StatusCodes.OK).json(events)
}

const getEventTypes = async (req: Request, res: Response) => {
  const eventTypes = await eventService.getAllEventTypes()

  res.status(StatusCodes.OK).json(eventTypes)
}

// Function to create an event
const createEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.createEventValidator
  >["body"]
  await eventService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

// Function to create an event type
const createEventType = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.createEventTypeValidator
  >["body"]
  await eventService.createEventType(body)

  res.sendStatus(StatusCodes.CREATED)
}

// Function to update an event
const updateEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.updateEventValidator
  >["body"]
  const { eventId } = req.params as z.infer<
    typeof eventValidator.updateEventValidator
  >["params"]

  await eventService.update({ id: eventId }, body)

  res.sendStatus(StatusCodes.OK)
}

// Function to delete an event
const deleteEvent = async (req: Request, res: Response) => {
  const { eventId } = req.params as z.infer<
    typeof eventValidator.deleteEventValidator
  >["params"]

  await eventService.deleteEvent({ id: eventId })

  res.sendStatus(StatusCodes.OK)
}

export const eventController = {
  createEvent,
  createEventType,
  updateEvent,
  deleteEvent,
  getEvents,
  getEventTypes,
}
