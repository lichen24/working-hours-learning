import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { notificationController } from "./notification.controller"

export const notificationRouter = express.Router()

// Get all notifications for that user
notificationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  notificationController.getNotificationForUser
)
