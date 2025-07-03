import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { notificationController } from "./notification.controller"
import { notificationValidator } from "./notification.validator"

export const notificationRouter = express.Router()

// Fetch all notifications of authenticated user
notificationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  notificationController.getNotificationsForUser
)

// Create a new notification (omit userId to create a global notification)
notificationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(notificationValidator.createNotificationValidator),
  notificationController.createNotification
)

// Mark all notifications as read for authenticated user
notificationRouter.put(
  "/",
  authMiddleware.verifyOrThrow,
  notificationController.updateAllNotifications
)

// Mark a single notification as read for authenticated user
notificationRouter.put(
  "/:notificationId",
  authMiddleware.verifyOrThrow,
  validator(notificationValidator.updateNotificationValidator),
  notificationController.updateNotificationById
)

// Delete a notification by ID
notificationRouter.delete(
  "/:notificationId",
  authMiddleware.verifyOrThrow,
  validator(notificationValidator.deleteNotificationValidator),
  notificationController.deleteNotificationById
)

// Delete multiple notifications by title
notificationRouter.delete(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(notificationValidator.removeMultipleNotificationsValidator),
  notificationController.deleteMultipleNotifications
)
