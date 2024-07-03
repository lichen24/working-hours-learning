import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { notificationController } from "./notification.controller"
import validator from "../../middleware/validator"
import { notificationValidator } from "./notification.validator"

export const notificationRouter = express.Router()

// Create a notification
notificationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(notificationValidator.createNotificationValidation),
  notificationController.createNotification
)

// Get all notifications for logged in user
notificationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  notificationController.getNotificationForUser
)
