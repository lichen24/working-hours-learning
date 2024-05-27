import { Prisma, ReservableType } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import client from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

const create = async (input: Prisma.BookingUncheckedCreateInput) => {
  const reservable = await client.reservable.findUnique({
    where: { id: input.reservableId },
  })

  if (!reservable) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      `Reservable of ID '${input.reservableId}' not found`
    )
  }

  if (!reservable.isEnabled) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      `Reservable of ID '${reservable.id}' cannot be reserved`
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
        "Cannot reserve anything past two weeks."
      )
    }
  }

  // Only digits allowed for startTime
  if (!/^\d+$/.test(input.startTime as string)) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      `startTime should contain only digits. Got '${input.startTime}'.`
    )
  }

  // Only digits allowed for endTime
  if (!/^\d+$/.test(input.endTime as string)) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      `endTime should contain only digits. Got '${input.endTime}'.`
    )
  }

  const overlappingReservations = await client.booking.findMany({
    where: {
      reservableId: input.reservableId,
      date: input.date,
      startTime: {
        lte: input.endTime,
        gte: input.startTime,
      },
      endTime: {
        lte: input.startTime,
        gte: input.endTime,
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
  })
}

const remove = async (bookingId: string) => {
  const reservation = await client.booking.findUnique({
    where: { id: bookingId },
  })

  if (!reservation) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      `Booking of ID '${bookingId}' not found`
    )
  }

  await client.booking.delete({
    where: { id: bookingId },
  })
}

const getById = async (id: string) => {
  return await client.booking.findUnique({
    where: { id },
    include: { reservable: true },
  })
}

const getByUserId = async (userId: string) => {
  return await client.booking.findMany({
    where: { userId },
    include: { reservable: true },
  })
}

const getAll = async () => {
  return await client.booking.findMany({
    include: {
      reservable: true,
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    },
  })
}

const getAllByReservableId = async (reservableId: string) => {
  return await client.booking.findMany({
    where: { reservableId },
    include: {
      reservable: true,
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    },
  })
}

const deleteOldReservations = async () => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  const oneWeekAgo = new Date(now)
  oneWeekAgo.setDate(now.getDate() - 7)

  await client.booking.deleteMany({ where: { date: { lte: oneWeekAgo } } })
}

// This cron job runs every day at 3AM.
cron.schedule("0 3 * * 0", deleteOldReservations, {
  timezone: "Europe/Helsinki",
})

const reservationService = {
  create,
  remove,
  getById,
  getByUserId,
  getAll,
  getAllByReservableId,
}

export default reservationService
