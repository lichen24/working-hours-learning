import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { permissionMap } from "../../../utils/permission"
import { bookingService } from "./booking.service"
import { bookingValidator } from "./booking.validator"

// Function to get all bookings
const getBookings = async (req: Request, res: Response) => {
  const bookings = await bookingService.getAll()
  res.status(StatusCodes.OK).json(bookings)
}

// Function to get booking by it's ID
const getBookingById = async (req: Request, res: Response) => {
  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.getBookingByIdValidator
  >["params"]
  const booking = await bookingService.getById({ id: bookingId })

  res.status(StatusCodes.OK).json(booking)
}

// Function to get bookings by reservable's ID (Devices, couches)
const getBookingsByReservableId = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof bookingValidator.getBookingsByReservableIdValidator
  >["params"]
  const bookings = await bookingService.getAllByReservableId({ reservableId })

  res.status(StatusCodes.OK).json(bookings)
}

// Function to get bookings by user's ID
const getBookingsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof bookingValidator.getBookingsByUserIdValidator
  >["params"]

  const bookings = await bookingService.getByUserId({ userId })

  res.status(StatusCodes.OK).json(bookings)
}

// Function to create a new booking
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
// Function to delete a booking by it's ID
// Checks that the user is either the booker or an admin
const deleteBooking = async (req: Request, res: Response) => {
  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.deleteBookingValidator
  >["params"]

  const booking = await bookingService.getById({ id: bookingId })

  if (
    booking.userId != req.user!.userId &&
    !permissionMap[Privilege.ADMIN].includes(req.user!.privilege)
  ) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "Forbidden, you must be the creator or an admin."
    )
  }

  await bookingService.remove({ id: bookingId })
  res.sendStatus(StatusCodes.OK)
}

export const bookingController = {
  createBooking,
  deleteBooking,
  getBookings,
  getBookingsByReservableId,
  getBookingById,
  getBookingsByUserId,
}
