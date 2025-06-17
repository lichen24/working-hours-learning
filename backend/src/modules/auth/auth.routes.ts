import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { authController } from "./auth.controller"

export const authRouter = express.Router()

// Verify token
authRouter.get(
  "/heartbeat",
  authMiddleware.verifyOrThrow,
  authController.heartbeat
)

// Refresh token
authRouter.get("/refresh-token", authController.refreshToken)

// Login
authRouter.post("/login", authController.login)

// Logout
authRouter.delete("/logout", authController.logout)
