import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to create an event
 * 
 * @param input - title, description, type, location and start date (end date optional)
 */
const createEvent = async (input: Prisma.EventCreateInput) => {
  await client.event.create({ data: input })
}

/**
 * Function to get all events
 * 
 * @returns - An array of event objects
 */
const getAllEvents = async () => {
  const events = await client.event.findMany()
  if(!events.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No events found!")
  }
  return events
}


export const eventService = {
  createEvent,
  getAllEvents,
}
