import express from "express"
import { authMiddleware } from "../../../middleware/auth"
import { permissionMiddleware } from "../../../middleware/permission"
import { validator } from "../../../middleware/validator"
import { reservableController } from "./reservable.controller"
import { reservableValidator } from "./reservable.validator"

export const reservableRouter = express.Router()

// Fetch all reservables
reservableRouter.get(
  "/all",
  validator(reservableValidator.getAllReservableValidator),
  reservableController.getAll
)

// Fetch a reservable by ID
reservableRouter.get(
  "/:reservableId",
  validator(reservableValidator.getReservableValidator),
  reservableController.getById
)

// Create a new reservable
reservableRouter.post(
  "/",
  validator(reservableValidator.createReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.create
)

// Update a reservable by ID
reservableRouter.put(
  "/:reservableId",
  validator(reservableValidator.getReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.updateById
)

// Delete a reservable by ID
reservableRouter.delete(
  "/:reservableId",
  validator(reservableValidator.getReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.deleteById
)
