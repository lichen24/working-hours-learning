import { Prisma, ReservableType } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import cron from "node-cron"
import client from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

/**
 * Function to get all bookings
 *
 * @returns - An array of booking objects
 */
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

/**
 * Function to get a booking by its ID
 *
 * @param unique - Booking's ID
 * @returns - A booking object
 */
const getById = async (unique: Prisma.BookingWhereUniqueInput) => {
  const booking = await client.booking.findUnique({
    where: unique,
    include: {
      reservable: true,
      user: { select: { id: true, firstName: true, lastName: true } },
    },
  })

  if (!booking) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No booking with this ID found!"
    )
  }
  return booking
}

/**
 * Function to get all bookings by reservable's ID
 *
 * @param input - Reservable's ID
 * @returns - An array of booking objects
 */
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

/**
 * Function to get bookings by user's ID
 *
 * @param input - User's ID
 * @returns - An array of booking objects
 */
const getByUserId = async (input: Prisma.BookingWhereInput) => {
  return await client.booking.findMany({
    where: input,
    include: {
      reservable: true,
      user: { select: { id: true, firstName: true, lastName: true } },
    },
  })
}

/**
 * Function to create a new booking
 *
 * @param input - date, start time, end time, user's ID and reservable's ID
 * @returns - created reservation object
 */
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

/**
 * Function to delete a booking
 *
 * @param unique - ID of the booking
 */
const remove = async (unique: Prisma.BookingWhereUniqueInput) => {
  const reservation = await client.booking.findUnique({
    where: unique,
  })

  if (!reservation) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      `Booking of ID '${unique}' not found`
    )
  }

  await client.booking.delete({
    where: unique,
  })
}

/**
 * Function to delete old reservations
 */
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

export const bookingService = {
  create,
  remove,
  getAll,
  getAllByReservableId,
  getById,
  getByUserId,
}
