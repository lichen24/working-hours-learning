import { Router } from "express"
import { authMiddleware } from "../../middleware/auth"
import { personelController } from "./personel.controller"

export const personelRouter = Router()

personelRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  personelController.getCurrentPersonel
)
