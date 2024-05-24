import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { reservationsRouter } from "./booking/booking.routes"
import { reservableController } from "./reservable.controller"
import { reservableValidator } from "./reservable.validator"

export const reservableRouter = express.Router()

reservableRouter.use("/reservations", reservationsRouter)

reservableRouter.get(
  "/",
  validator(reservableValidator.getAllReservableValidator),
  reservableController.getAllReservables
)
reservableRouter.get(
  "/:reservableId",
  validator(reservableValidator.getReservableValidator),
  reservableController.getReservable
)

// Admin route
reservableRouter.post(
  "/",
  validator(reservableValidator.createReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.createReservable
)
reservableRouter.put(
  "/:reservableId",
  validator(reservableValidator.getReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.updateReservable
)
reservableRouter.delete(
  "/:reservableId",
  validator(reservableValidator.getReservableValidator),
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  reservableController.deleteReservable
)
