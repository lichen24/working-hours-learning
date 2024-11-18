import express from 'express'
import { authMiddleware } from '../../../middleware/auth'
import { validator } from '../../../middleware/validator'
import { bookingController } from './booking.controller'
import { bookingValidator } from './booking.validator'

export const bookingRouter = express.Router()

// Get all bookings
bookingRouter.get(
  '/all',
  authMiddleware.verifyOrThrow,
  bookingController.getBookings
)

// Get a booking by Id
bookingRouter.get(
  '/by-booking/:bookingId',
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingByIdValidator),
  bookingController.getBookingById
)

// Get all bookings by the reserved item/space/computer
bookingRouter.get(
  '/by-reservable/:reservableId',
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingsByReservableIdValidator),
  bookingController.getBookingsByReservableId
)

// Get bookings by user id
bookingRouter.get(
  '/by-user/:userId',
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.getBookingsByUserIdValidator),
  bookingController.getBookingsByUserId
)

// Create a booking
bookingRouter.post(
  '/:reservableId',
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.createBookingValidator),
  bookingController.createBooking
)

// Delete a booking
// This route has permission check in controller.
bookingRouter.delete(
  '/:bookingId',
  authMiddleware.verifyOrThrow,
  validator(bookingValidator.deleteBookingValidator),
  bookingController.deleteBooking
)
