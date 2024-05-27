import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import validator from "../../../middleware/validator"
import { bookingController } from "./booking.controller"
import { bookingValidator } from "./booking.validator"

export const bookingRouter = express.Router()

// Get all bookings
bookingRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  bookingController.getBookings
)

// Get all bookings by the reserved item/space/computer
bookingRouter.get(
  "/:reservableId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingsByReservableIdValidator),
  bookingController.getBookingsByReservableId
)

// Create a booking
bookingRouter.post(
  "/:reservableId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.createBookingValidator),
  bookingController.createBooking
)

// Get a booking by Id
bookingRouter.get(
  "/:bookingId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingByIdValidator),
  bookingController.getBooking
)

// Delete a booking
bookingRouter.delete(
  "/:bookingId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.deleteBookingValidator),
  bookingController.deleteBooking
)
