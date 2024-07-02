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
  const body = req.body as z.infer<typeof eventValidator.createEventValidation>["body"]
  await eventService.createEvent(body)

  res.sendStatus(StatusCodes.CREATED)
}
/*
const updateEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof eventValidator.updateEventValidation>["body"]
}
*/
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
  getEvents,
}
