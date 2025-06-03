import {
  NotificationCreatePayload,
  NotificationDeleteMultiplePayload,
  NotificationDeletePayload,
} from "@/types/notification/request"
import { Notification } from "@/types/notification/response"
import { safePathParam } from "@/utils/safe-path-param"
import { API } from "../config"

// Fetch all notifications of authenticated user
const getAll = async () =>
  await API.get<Notification[]>("/api/v1/notification")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to fetch all notifications:", error)
      throw error
    })

// Create a new notification (omit userId to create a global notification)
const create = async (notificationData: NotificationCreatePayload) =>
  await API.post<void>("/api/v1/notification", notificationData)
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to create notification:", error)
      throw error
    })

// Update all notifications of authenticated user
const markAsReadAll = async () =>
  await API.put<void>("/api/v1/notification")
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to update all notifications:", error)
      throw error
    })

// Update a notification by ID of authenticated user
const markAsReadById = async (notificationId: string) =>
  await API.put<void>(`/api/v1/notification/${safePathParam(notificationId)}`)
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to update notification with ID '${notificationId}':`,
        error
      )
      throw error
    })

// Delete a notification by ID
const deleteById = async (
  notificationId: string,
  notificationData: NotificationDeletePayload
) =>
  await API.delete<void>(
    `/api/v1/notification/${safePathParam(notificationId)}`,
    { data: { body: notificationData } }
  )
    .then(({ data }) => data)
    .catch((error) => {
      console.error(
        `Failed to delete notification with ID '${notificationId}':`,
        error
      )
      throw error
    })

// Delete multiple notifications by title
const deleteMultiple = async (
  notificationData: NotificationDeleteMultiplePayload
) =>
  await API.delete<void>("/api/v1/notification", {
    data: { body: notificationData },
  })
    .then(({ data }) => data)
    .catch((error) => {
      console.error("Failed to delete multiple notifications:", error)
      throw error
    })

export const notificationAPI = {
  getAll,
  create,
  markAsReadAll,
  markAsReadById,
  deleteById,
  deleteMultiple,
}
