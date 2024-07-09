import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { permissionMap } from "../../../utils/permission"
import { bookingService } from "./booking.service"
import { bookingValidator } from "./booking.validator"

/**
 * Function to create a new booking
 * Takes reservable's ID from URL parameters
 *
 * Responds with OK(200) and a json object of the reservation
 */
const createBooking = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof bookingValidator.createBookingValidator
  >["params"]
  const body = req.body as z.infer<
    typeof bookingValidator.createBookingValidator
  >["body"]

  const reservation = await bookingService.create({
    ...body,
    reservableId,
    userId: req.user!.userId,
  })

  res.status(StatusCodes.OK).json(reservation)
}
/**
 * Function to delete a booking by it's ID
 * Takes booking's ID from URL parameters
 * Checks that the user is either the booker or an admin
 *
 * Responds with OK(200)
 */
const deleteBooking = async (req: Request, res: Response) => {
  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.deleteBookingValidator
  >["params"]

  const booking = await bookingService.getById(bookingId)

  if (
    booking.userId != req.user!.userId &&
    !permissionMap[Privilege.ADMIN].includes(req.user!.privilege)
  ) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Unauthorized")
  }

  await bookingService.remove({ id: bookingId })
  res.sendStatus(StatusCodes.OK)
}

const getBookings = async (req: Request, res: Response) => {
  const bookings = await bookingService.getAll()
  res.status(StatusCodes.OK).json(bookings)
}

const getBookingsByReservableId = async (req: Request, res: Response) => {
  const bookings = await bookingService.getAllByReservableId(
    req.params.reservableId
  )

  res.json(bookings)
}

const getBooking = async (req: Request, res: Response) => {
  const booking = await bookingService.getById(req.params.reservationId)

  res.json(booking)
}

const getBookingsByUserId = async (req: Request, res: Response) => {
  const bookings = await bookingService.getByUserId(req.params.userId)
  res.json(bookings)
}

export const bookingController = {
  createBooking,
  deleteBooking,
  getBookings,
  getBookingsByReservableId,
  getBooking,
  getBookingsByUserId,
}
