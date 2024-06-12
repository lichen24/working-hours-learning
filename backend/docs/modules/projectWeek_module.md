# Project Week

`/api/v1/project-week`

## Get project weeks under user

**EndPoint** `GET /`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 Ok
- 500 Internal Server Error

**Example:**

```json
{
  "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
  "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
  "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
  "courseId": "1",
  "week": 24,
  "createdAt": "2024-06-12T08:25:44.200Z",
  "updatedAt": "2024-06-12T08:25:44.200Z",
  "adminsComment": null,
  "accepted": false,
  "sent": false
}
```

## Delete week

**EndPoint** `DELETE /`

Description: Week deleted by week number.

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)
  **Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK
- 500 Internal Server Error

**Body:**

```typescript
{
  weekId: string
}
```

## Create Week

**EndPoint** `POST /`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Responses:**

- 400 Bad Request
- 409 Conflict
- 201 Created
- 500 Internal Server Error

**Body:**

```typescript
{
  courseId: string,
  projectId: string
}
```

## Update weeks Admin To verify

**EndPoint** `PUT /`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID) user also must be at least admin

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK
- 500 Internal Server Error

**Body:**

```typescript
{
  sent: boolean
  accepted: boolean
  weekId: string //unique identifier
  adminsComment: string
}
```

## Update weeks sends all work done that week

**EndPoint** `PUT /sent`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK
- 500 Internal Server Error

**Body:**

```typescript
{
  sent: boolean
  weekId: string //unique identifier
}
```
