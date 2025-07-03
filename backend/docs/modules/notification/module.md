# Notification Module

`/api/v1/notification`

## Fetch all notifications of authenticated user

### Endpoint

`GET` `/`

### Permissions

- Authenticated user

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Notification[]`

```ts
interface Notification {
  id: string
  title: string
  content: string
  isRead: boolean
  userId: string | null
  createdAt: Date
  updatedAt: Date
}
```

## Create a new notification (omit userId to create a global notification)

### Endpoint

`POST` `/`

### Permissions

- Authenticated user

### Validator

- [createNotificationValidator](validators.md#createNotificationValidator)

_Omitting `userId` to creates a global notification._

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Mark all notifications as read for authenticated user

### Endpoint

`PUT` `/`

### Permissions

- Authenticated user

### Response

#### Possible Status Codes:

- 204 **No Content**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Mark a single notification as read for authenticated user

### Endpoint

`PUT` `/:notificationId`

### Path Parameters

- `notificationId` - the UUID of a notification

### Permissions

- Authenticated user

### Validator

- [updateNotificationValidator](validators.md#updateNotificationValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Notification not found
- 500 **Internal Server Error**

## Delete a notification by ID

### Endpoint

`DELETE` `/:notificationId`

### Path Parameters

- `notificationId` - the UUID of a notification

### Permissions

- Authenticated user

### Validator

- [deleteNotificationValidator](validators.md#deleteNotificationValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Notification not found
- 500 **Internal Server Error**

## Delete multiple notifications

### Endpoint

`DELETE` `/`

### Permissions

- Admin and up

### Validator

- [removeMultipleNotificationsValidator](validators.md#removeMultipleNotificationsValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No notifications found
- 500 **Internal Server Error**
