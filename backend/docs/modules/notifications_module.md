# Notifications module

`/api/v1/notifications`

## List all notifications

**Endpoint:** `GET /`

**Description:** Retrieves all notifications for logged in user. Updates personal notifications isRead to true.

**Body response:**

```typescript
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

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new notification

**Endpoint:** `POST /`

**Description:** Creates a new notification

**Body:**

```typescript
interface NotificationCreate {
  title: string
  content: string
  userId?: string | undefined
}
```

**Zod schema:**

```typescript
const createNotificationValidator = z.object({
  body: z.object({
    title: z.string(),
    content: z.string(),
    userId: z.string().optional(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 201 Created
