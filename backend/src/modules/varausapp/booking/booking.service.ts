import { Prisma, ReservableType } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import { client } from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

const getAll = async () => {
  return await client.booking.findMany({
    include: {
      reservable: true,
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  })
}

const getAllToday = async () => {
  const yesterday = new Date(new Date().setDate(new Date().getDate() - 1))
  const tomorrow = new Date(new Date().setDate(new Date().getDate() + 1))

  return await client.booking.findMany({
    where: {
      date: {
        gt: yesterday,
        lt: tomorrow,
      },
    },
    select: {
      reservable: { select: { id: true, name: true, isEnabled: true } },
      startTime: true,
      endTime: true,
    },
  })
}

const getById = async (unique: Prisma.BookingWhereUniqueInput) => {
  const booking = await client.booking.findUniqueOrThrow({
    where: unique,
    include: {
      reservable: true,
      user: { select: { id: true, firstName: true, lastName: true } },
    },
  })

  return booking
}

const getAllByReservableId = async (input: Prisma.BookingWhereInput) => {
  return await client.booking.findMany({
    where: input,
    include: {
      reservable: true,
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  })
}

const getByUserId = async (input: Prisma.BookingWhereInput) => {
  return await client.booking.findMany({
    where: input,
    include: {
      reservable: true,
      user: { select: { id: true, firstName: true, lastName: true } },
    },
  })
}

const create = async (input: Prisma.BookingUncheckedCreateInput) => {
  const reservable = await client.reservable.findUnique({
    where: { id: input.reservableId },
  })

  if (!reservable) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Reservable not found")
  }

  if (!reservable.isEnabled) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Reservable cannot be reserved"
    )
  }

  // Prevent reserving computers past two weeks from now
  if (reservable.type === ReservableType.Computer) {
    const reservationDate = new Date(input.date)
    const now = new Date()
    now.setDate(now.getDate() + 14)

    if (reservationDate > now) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "Cannot reserve anything past two weeks"
      )
    }
  }

  const overlappingReservations = await client.booking.findMany({
    where: {
      reservableId: input.reservableId,
      date: input.date,
      startTime: {
        gte: input.startTime,
        lte: input.endTime,
      },
      endTime: {
        gte: input.startTime,
        lte: input.endTime,
      },
    },
  })

  if (overlappingReservations.length > 0) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "Reservation overlaps with an existing reservation"
    )
  }

  return await client.booking.create({
    data: input,
    include: {
      reservable: true,
      user: { select: { id: true, firstName: true, lastName: true } },
    },
  })
}

const remove = async (unique: Prisma.BookingWhereUniqueInput) => {
  const reservation = await client.booking.findUnique({
    where: unique,
  })

  if (!reservation) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Booking not found")
  }

  await client.booking.delete({
    where: unique,
  })
}

const deleteOldReservations = async () => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  const oneWeekAgo = new Date(now)
  oneWeekAgo.setDate(now.getDay() - 7)

  await client.booking.deleteMany({ where: { date: { lte: oneWeekAgo } } })
}

// This cron job runs every day at 3AM.
cron.schedule("0 3 * * 0", deleteOldReservations, {
  timezone: "Europe/Helsinki",
})

export const bookingService = {
  create,
  remove,
  getAll,
  getAllToday,
  getAllByReservableId,
  getById,
  getByUserId,
}
