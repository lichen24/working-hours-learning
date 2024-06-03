import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { permissionMap } from "../../../utils/permission"
import { bookingService } from "./booking.service"
import { bookingValidator } from "./booking.validator"

const createBooking = async (req: Request, res: Response) => {
  const reservableId = req.params.reservableId
  const { date, startTime, endTime } = req.body

  const reservation = await bookingService.create({
    reservableId,
    userId: req.user!.userId,
    date,
    startTime,
    endTime,
  })
  res.json(reservation)
}

const deleteBooking = async (req: Request, res: Response) => {
  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.deleteBookingValidator
  >["params"]

  const booking = await bookingService.getById(bookingId)
  if (!booking) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Booking not found")
  }

  if (
    booking.userId != req.user!.userId &&
    !permissionMap[Privilege.ADMIN].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Unauthorized")
  }

  await bookingService.remove(bookingId)
  res.sendStatus(StatusCodes.OK)
}

const getBooking = async (req: Request, res: Response) => {
  const booking = await bookingService.getById(req.params.reservationId)

  if (!booking) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Booking not found")
  }

  res.json(booking)
}

const getBookingsByReservableId = async (req: Request, res: Response) => {
  const bookings = await bookingService.getAllByReservableId(
    req.params.reservableId
  )

  res.json(bookings)
}

const getBookings = async (req: Request, res: Response) => {
  const bookings = await bookingService.getAll()
  res.json(bookings)
}

const getBookingsByUserId = async (req: Request, res: Response) => {
  const bookings = await bookingService.getByUserId(req.params.userId)
  res.json(bookings)
}

export const bookingController = {
  createBooking,
  deleteBooking,
  getBooking,
  getBookingsByReservableId,
  getBookings,
  getBookingsByUserId,
}
