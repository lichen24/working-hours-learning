import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { authController } from "./auth.controller"

export const authRouter = express.Router()

// Login route
authRouter.post("/login", authController.loginRoute)

// Authentication check route, also returns user data
authRouter.get(
  "/heartbeat",
  authMiddleware.verifyOrThrow,
  authController.heartbeatRoute
)

// Logout route
// It clears the auth token cookie.
// Using this is optional, but recommended.
// This is because there might be changes to the authentication flow which may make this a required step
authRouter.delete("/logout", authController.logoutRoute)
