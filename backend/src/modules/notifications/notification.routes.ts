import express from "express"
import { authMiddleware } from "../../middleware/auth"
import validator from "../../middleware/validator"
import { notificationController } from "./notification.controller"
import { notificationValidator } from "./notification.validator"

export const notificationRouter = express.Router()

// Get all notifications for logged in user
notificationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  notificationController.getNotificationForUser
)

// Create a notification
notificationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(notificationValidator.createNotificationValidator),
  notificationController.createNotification
)

// Delete a notification
notificationRouter.delete(
  "/:notificationId",
  authMiddleware.verifyOrThrow,
  validator(notificationValidator.getNotificationValidator),
  notificationController.deleteNotification
)
