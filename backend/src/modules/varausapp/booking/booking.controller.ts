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
  if (
    req.query.userId &&
    req.query.userId != req.user!.userId &&
    !permissionMap[Privilege.ADMIN].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Unauthorized")
  }

  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.deleteBookingValidator
  >["params"]

  await bookingService.remove(bookingId)
  res.sendStatus(StatusCodes.OK)
}

const getBooking = async (req: Request, res: Response) => {
  const booking = await bookingService.getById(req.params.reservationId)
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
