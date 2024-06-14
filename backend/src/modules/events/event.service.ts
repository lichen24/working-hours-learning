import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

const getAllEvents = async () => {
  return await client.event.findMany()
}

const createEvent = async (input: Prisma.EventCreateInput) => {
  return await client.event.create({ data: input })
}

export const eventService = {
  createEvent,
  getAllEvents,
}
