import { Router } from "express"
import { authMiddleware } from "../../middleware/auth"
import { personnelController } from "./personnel.controller"

export const personnelRouter = Router()

personnelRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  personnelController.getCurrentPersonnel
)
