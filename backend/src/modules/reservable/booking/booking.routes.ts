import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import validator from "../../../middleware/validator"
import { bookingController } from "./booking.controller"
import { bookingValidator } from "./booking.validator"

export const reservationsRouter = express.Router()

// Get all bookings
reservationsRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  bookingController.getBookings
)

// Get all bookings by the reserved item/space/computer
reservationsRouter.get(
  "/:reservableId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingsByReservableIdValidator),
  bookingController.getBookingsByReservableId
)

// Create a booking
reservationsRouter.post(
  "/:reservableId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.createBookingValidator),
  bookingController.createBooking
)

// Get a booking by Id
reservationsRouter.get(
  "/:bookingId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingByIdValidator),
  bookingController.getBooking
)

// Delete a booking
reservationsRouter.delete(
  "/:bookingId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.deleteBookingValidator),
  bookingController.deleteBooking
)
