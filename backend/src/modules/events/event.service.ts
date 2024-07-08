import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to create an event
 *
 * @param input - title, description, type, location and start date (end date optional)
 */
const create = async (input: Prisma.EventCreateInput) => {
  await client.event.create({ data: input })
}

/**
 * Function to update an event
 *
 * @param unique - ID of the event
 * @param input - All the same data as in create but as optional
 */
const update = async (
  unique: Prisma.EventWhereUniqueInput,
  input: Prisma.EventUpdateInput
) => {
  const event = await client.event.findUnique({
    where: unique,
  })

  if (!event) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Event with that ID not found!"
    )
  }

  await client.event.update({
    where: unique,
    data: input,
  })
}

/**
 * Function to delete an event
 *
 * @param unique - ID of the event
 */
const deleteEvent = async (unique: Prisma.EventWhereUniqueInput) => {
  const event = await client.event.findUnique({
    where: unique,
  })
  if (!event) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Event with that ID not found!"
    )
  }

  await client.event.delete({
    where: unique,
  })
}

/**
 * Function to get all events
 *
 * @returns - An array of event objects
 */
const getAllEvents = async () => {
  const events = await client.event.findMany()
  if (!events.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No events found!")
  }
  return events
}

export const eventService = {
  create,
  update,
  deleteEvent,
  getAllEvents,
}
