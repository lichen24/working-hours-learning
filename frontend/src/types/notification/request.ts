export interface NotificationCreatePayload {
  title: string
  content: string
  userId?: string
}

export interface NotificationDeletePayload {
  notificationId: string
}

export interface NotificationDeleteMultiplePayload {
  title: string
}
