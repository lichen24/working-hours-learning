import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import type { AllPaginatedEventsFilter } from "../../types/request-filter"
import { RequestError } from "../../utils/errors"

const getAllEventTypes = async () => {
  const eventTypes = await client.eventType.findMany()

  return eventTypes
}

const getAllEvents = async (filterOptions?: AllPaginatedEventsFilter) => {
  const page = Number(filterOptions?.page ?? 1)
  const take = Number(filterOptions?.take ?? 10)
  const offset = (page - 1) * take

  const filter: AllPaginatedEventsFilter & {
    startDate?: object
  } = {
    take,
    page,
    name: String(filterOptions?.name ?? ""),
    status: filterOptions?.status ?? undefined,
    startDate: {},
    sortBy: filterOptions?.sortBy ?? undefined,
    orderBy: filterOptions?.orderBy ?? "asc",
  }

  const now = new Date()
  if (filter?.status === "PAST") {
    filter.startDate = { lt: now }
  } else if (filter?.status === "UPCOMING") {
    filter.startDate = { gt: now }
  } else {
    filter.startDate = undefined
  }

  let orderBy = {}
  if (filter.sortBy === "name") {
    orderBy = { title: filter.orderBy }
  } else if (filter.sortBy === "type") {
    orderBy = [
      { eventType: { name: filter.orderBy } },
      { title: filter.orderBy },
    ]
  } else if (filter.status === "PAST") {
    orderBy = { startDate: "desc" }
  } else if (filter.status === "UPCOMING") {
    orderBy = { startDate: "asc" }
  }

  const data = await client.event.findMany({
    where: {
      startDate: filter?.startDate,
      title: { contains: filter.name, mode: Prisma.QueryMode.insensitive },
    },
    take,
    skip: offset,
    orderBy,
    include: {
      eventType: true,
    },
  })

  const count = await client.event.count({
    where: {
      startDate: filter?.startDate,
      title: { contains: filter.name, mode: Prisma.QueryMode.insensitive },
    },
  })

  return { data, count }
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
  getAllEventTypes,
  getAllEventsPaginated: getAllEvents,
}
