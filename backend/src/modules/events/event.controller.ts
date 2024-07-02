import { StatusCodes } from "http-status-codes"
import { Request, Response } from "express"
import { z } from "zod"
import { eventService } from "./event.service"
import { eventValidator } from "./event.validator"

/**
 * Function to create an event
 *
 * Responds with CREATED(201)
 */
const createEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.createEventValidation
  >["body"]
  await eventService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update an event
 * Takes ID of the event from URL parameters
 *
 * Responds with OK(200)
 */
const updateEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.updateEventValidation
  >["body"]
  const { id } = req.params as z.infer<
    typeof eventValidator.updateEventValidation
  >["params"]

  await eventService.update({ id }, body)

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to delete an event
 * Takes ID of the event from URL parameters
 * 
 * Responds with OK(200)
 */
const deleteEvent = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof eventValidator.deleteEventValidation
  >["params"]

  await eventService.deleteEvent({ id })

  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get all events
 *
 * Responds with OK(200) and a json which has an array of event objects
 */
const getEvents = async (req: Request, res: Response) => {
  const events = await eventService.getAllEvents()

  res.status(StatusCodes.OK).json(events)
}

export const eventController = {
  createEvent,
  updateEvent,
  deleteEvent,
  getEvents,
}
