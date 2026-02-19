import type { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import type { z } from "zod"
import { RequestError } from "../../utils/errors"
import { eventService } from "./event.service"
import type { eventValidator } from "./event.validator"

const getEvents = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof eventValidator.getPaginatedEventsValidator
  >["query"]
  const events = await eventService.getAllEventsPaginated(query)

  res.status(StatusCodes.OK).json(events)
}

const getEventTypes = async (_: Request, res: Response) => {
  const eventTypes = await eventService.getAllEventTypes()
  res.status(StatusCodes.OK).json(eventTypes)
}

const createEvent = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.createEventValidator
  >["body"]
  if (Date.parse(body.startDate) >= Date.parse(body.endDate)) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "endDate must be after startDate"
    )
  }
  await eventService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

const createEventType = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.createEventTypeValidator
  >["body"]

  await eventService.createEventType(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateEventById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof eventValidator.updateEventValidator
  >["body"]

  const { eventId } = req.params as z.infer<
    typeof eventValidator.updateEventValidator
  >["params"]

  await eventService.update({ id: eventId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteEventById = async (req: Request, res: Response) => {
  const { eventId } = req.params as z.infer<
    typeof eventValidator.deleteEventValidator
  >["params"]

  await eventService.deleteEvent({ id: eventId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const eventController = {
  createEvent,
  createEventType,
  updateEventById,
  deleteEventById,
  getEvents,
  getEventTypes,
}
