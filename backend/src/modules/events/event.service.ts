import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

// Function to get all events
const getAllEvents = async () => {
  const events = await client.event.findMany()
  if (!events.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No events found!")
  }
  return events
}

// Function to create an event
const create = async (input: Prisma.EventCreateInput) => {
  await client.event.create({ data: input })
}

// Function to update an event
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

// Function to delete an event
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

export const eventService = {
  create,
  update,
  deleteEvent,
  getAllEvents,
}
