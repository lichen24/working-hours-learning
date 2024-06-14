import { Request, Response } from "express"
import { z } from "zod"
import { eventService } from "./event.service"
import { eventValidator } from "./event.validator"

const getEvents = async (req: Request, res: Response) => {
  const events = await eventService.getAllEvents()
  res.json(events)
}

const createEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<typeof eventValidator.createEvent>
  await eventService.createEvent(body)
}

export const eventController = {
  getEvents,
  createEvent,
}
