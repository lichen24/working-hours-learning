import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { RequestError } from "../../../utils/errors"
import { permissionMap } from "../../../utils/permission"
import { bookingService } from "./booking.service"
import { bookingValidator } from "./booking.validator"

const getAll = async (_: Request, res: Response) => {
  const bookings = await bookingService.getAll()
  res.status(StatusCodes.OK).json(bookings)
}

const getAllToday = async (_: Request, res: Response) => {
  const bookings = await bookingService.getAllToday()

  res.status(StatusCodes.OK).json(
    bookings.map((t) => ({
      id: t.reservable.id,
      name: t.reservable.name,
      isEnabled: t.reservable.isEnabled,
      startTime: t.startTime,
      endTime: t.endTime,
    }))
  )
}

const getById = async (req: Request, res: Response) => {
  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.getBookingByIdValidator
  >["params"]

  const booking = await bookingService.getById({ id: bookingId })

  res.status(StatusCodes.OK).json(booking)
}

const getByReservableId = async (req: Request, res: Response) => {
  const { reservableId } = req.params as z.infer<
    typeof bookingValidator.getBookingsByReservableIdValidator
  >["params"]

  const bookings = await bookingService.getAllByReservableId({ reservableId })

  res.status(StatusCodes.OK).json(bookings)
}

const getByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof bookingValidator.getBookingsByUserIdValidator
  >["params"]

  const bookings = await bookingService.getByUserId({ userId })

  res.status(StatusCodes.OK).json(bookings)
}

const createByReservableId = async (req: Request, res: Response) => {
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

const deleteById = async (req: Request, res: Response) => {
  const { bookingId } = req.params as z.infer<
    typeof bookingValidator.deleteBookingValidator
  >["params"]

  const booking = await bookingService.getById({ id: bookingId })

  // Only admins and above are permitted to delete other users' bookings
  if (
    !permissionMap[Privilege.ADMIN].includes(req.user!.privilege) &&
    booking.userId != req.user!.userId
  ) {
    throw new RequestError(StatusCodes.FORBIDDEN, "Insufficient permissions")
  }

  await bookingService.remove({ id: bookingId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const bookingController = {
  createByReservableId,
  deleteById,
  getAll,
  getAllToday,
  getByReservableId,
  getById,
  getByUserId,
}
