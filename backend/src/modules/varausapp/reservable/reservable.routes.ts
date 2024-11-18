import express from 'express'
import { authMiddleware } from '../../../middleware/auth'
import { permissionMiddleware } from '../../../middleware/permission'
import { validator } from '../../../middleware/validator'
import { reservableController } from './reservable.controller'
import { reservableValidator } from './reservable.validator'

export const reservableRouter = express.Router()

// User's routes

// Get all reservables
reservableRouter.get(
  '/all',
  validator(reservableValidator.getAllReservableValidator),
  reservableController.getAllReservables
)

// Get reservable by its ID
reservableRouter.get(
  '/:reservableId',
  validator(reservableValidator.getReservableValidator),
  reservableController.getReservable
)

// Admin routes

// Create a new reservable
reservableRouter.post(
  '/',
  validator(reservableValidator.createReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.createReservable
)

// Update a reservable
reservableRouter.put(
  '/:reservableId',
  validator(reservableValidator.getReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.updateReservable
)

// Delete a reservable
reservableRouter.delete(
  '/:reservableId',
  validator(reservableValidator.getReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.deleteReservable
)
