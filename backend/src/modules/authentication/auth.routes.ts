import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { authController } from "./auth.controller"

export const authRouter = express.Router()

authRouter.post("/login", authController.loginRoute)

authRouter.get(
  "/heartbeat",
  authMiddleware.verifyOrThrow,
  authController.heartbeatRoute
)

authRouter.delete("/logout", authController.logoutRoute)
