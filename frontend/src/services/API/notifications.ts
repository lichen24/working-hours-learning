import { Notification } from "@/types/notification"
import { API } from "../config"

const getNotifications = async (): Promise<Notification[]> => {
  const response = await API<Notification[]>("/api/v1/notifications")
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to fetch notifications.")
    })

  return response
}

const markNotificationAsRead  = async (notificationId :string): Promise<Notification[]> => {
  
  const response = await API.put<Notification[]>(`/api/v1/notifications/${notificationId}`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to read notification.")
    })

  return response
}

const markAllNotificationsAsRead  = async (): Promise<Notification[]> => {
  const response = await API.put<Notification[]>(`/api/v1/notifications`)
    .then(({ data }) => {
      return data
    })
    .catch(() => {
      throw new Error("Failed to read all notifications.")
    })

  return response
}

export const notificationsServices = {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
}
