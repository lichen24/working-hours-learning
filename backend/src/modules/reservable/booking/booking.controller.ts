import { Privilege } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { RequestError } from "../../../utils/errors"
import userService from "../../users/user.service"
import reservationService from "./booking.service"

const createBooking = async (req: Request, res: Response) => {
  const reservableId = req.params.reservableId
  const { date, startTime, endTime } = req.body

  const reservation = await reservationService.create({
    reservableId,
    userId: req.user!.userId,
    date,
    startTime,
    endTime,
  })
  res.json(reservation)
}

const deleteBooking = async (req: Request, res: Response) => {
  const userPrivilege = await userService.getPrivilege({ id: req.user!.userId })

  if (
    req.user!.userId != req.body.userId ||
    userPrivilege.privilege === Privilege.STUDENT
  ) {
    throw new RequestError(StatusCodes.UNAUTHORIZED, "Unauthorized")
  }

  await reservationService.remove(req.params.reservationId)
  res.sendStatus(StatusCodes.OK)
}

const getBooking = async (req: Request, res: Response) => {
  const reservation = await reservationService.getById(req.params.reservationId)
  res.json(reservation)
}

const getBookingsByReservableId = async (req: Request, res: Response) => {
  const reservations = await reservationService.getAllByReservableId(
    req.params.reservableId
  )
  res.json(reservations)
}

const getBookings = async (req: Request, res: Response) => {
  const reservations = await reservationService.getAll()
  res.json(reservations)
}

const getBookingsByUserId = async (req: Request, res: Response) => {
  const reservations = await reservationService.getByUserId(req.params.userId)
  res.json(reservations)
}

export const bookingController = {
  createBooking,
  deleteBooking,
  getBooking,
  getBookingsByReservableId,
  getBookings,
  getBookingsByUserId,
}
