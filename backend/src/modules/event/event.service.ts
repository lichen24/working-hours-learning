import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

const getAllEvents = async () => {
  const events = await client.event.findMany()

  if (!events.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No events found")
  }

  return events
}

const getAllEventTypes = async () => {
  const eventTypes = await client.eventType.findMany()

  if (!eventTypes.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No event types found")
  }

  return eventTypes
}

const create = async (input: Prisma.EventUncheckedCreateInput) => {
  await client.event.create({ data: input })
}

const createEventType = async (input: Prisma.EventTypeCreateInput) => {
  const existingType = await client.eventType.findFirst({
    where: {
      name: input.name,
    },
  })

  if (existingType) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "Event type's name already in use"
    )
  }

  await client.eventType.create({ data: input })
}

const update = async (
  unique: Prisma.EventWhereUniqueInput,
  input: Prisma.EventUpdateInput
) => {
  const event = await client.event.findUnique({
    where: unique,
  })

  if (!event) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Event not found")
  }

  await client.event.update({
    where: unique,
    data: input,
  })
}

const deleteEvent = async (unique: Prisma.EventWhereUniqueInput) => {
  const event = await client.event.findUnique({
    where: unique,
  })

  if (!event) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Event not found")
  }

  await client.event.delete({
    where: unique,
  })
}

export const eventService = {
  create,
  createEventType,
  update,
  deleteEvent,
  getAllEvents,
  getAllEventTypes,
}
