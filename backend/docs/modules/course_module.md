# Courses Module

`/api/v1/course`

## List Courses

**Endpoint:** `GET /`

Description: Retrieves a list of all available courses.

**Response:**

- 500 Internal Server Error
- 200 OK

## Get Course by ID

**Endpoint:** `GET /:courseId`

**Path Parameters:**

- `courseId`: The unique identifier of the user (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

## Add New Course

**Endpoint:** `POST /`

**Body:**

```typescript
{
  name: string
  isActive: boolean
}
```

Description: Creates a new course with the specified name.

**Responses:**

- 500 Internal Server Error
- 201 Created
