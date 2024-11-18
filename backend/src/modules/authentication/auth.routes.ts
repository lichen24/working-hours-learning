import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { authController } from "./auth.controller"

export const authRouter = express.Router()

// Authentication check route, also returns user data
authRouter.get(
  "/heartbeat",
  authMiddleware.verifyOrThrow,
  authController.heartbeatRoute
)

// Refresh token route
authRouter.get("/refresh-access-token", authController.refreshAccessToken)

// Login route
authRouter.post("/login", authController.loginRoute)

// Logout route
authRouter.delete("/logout", authController.logoutRoute)
