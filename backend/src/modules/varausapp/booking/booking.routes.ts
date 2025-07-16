import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import { validator } from "../../../middleware/validator"
import { bookingController } from "./booking.controller"
import { bookingValidator } from "./booking.validator"

export const bookingRouter = express.Router()

// Fetch all bookings
bookingRouter.get(
  "/all",
  authMiddleware.verifyOrThrow,
  bookingController.getAll
)

// Fetch all today's bookings, no auth
bookingRouter.get("/today", bookingController.getAllToday)

// Fetch a booking by ID
bookingRouter.get(
  "/by-booking/:bookingId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingByIdValidator),
  bookingController.getById
)

// Fetch all bookings for a reservable item
bookingRouter.get(
  "/by-reservable/:reservableId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingsByReservableIdValidator),
  bookingController.getByReservableId
)

// Fetch all bookings by user ID
bookingRouter.get(
  "/by-user/:userId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingsByUserIdValidator),
  bookingController.getByUserId
)

// Create a new booking
bookingRouter.post(
  "/:reservableId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.createBookingValidator),
  bookingController.createByReservableId
)

// Delete a booking by ID
bookingRouter.delete(
  "/:bookingId",
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.deleteBookingValidator),
  bookingController.deleteById
)
