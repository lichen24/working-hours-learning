import { Router } from "express"
import { authMiddleware } from "../../middleware/auth"
import { staffController } from "./staff.controller"

export const staffRouter = Router()

// Fetch all current staff
staffRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  staffController.getCurrentStaff
)
