# Courses Module

`/api/v1/courses`

## List Courses

**Endpoint:** `GET /`

Description: Retrieves a list of all available courses.

**Response:**

- 500 Internal Server Error
- 200 OK

**Example Response:**

```typescript
[
  { id: 1, name: "Course 1" },
  { id: 2, name: "Course 2" },
  { id: 3, name: "Course 3" }
]
```

## Get Course by ID

**Endpoint:** `GET /:id`

**Path Parameters:**

id: The unique identifier of the course (number)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

**Example Response:**

```typescript
{
  id: 1,
  name: "Course 1"
}
```

## Add New Course

**Endpoint:** `POST /`

**Body:**

```typescript
{
  name: string
}
```

Description: Creates a new course with the specified name.

**Response:**

- 500 Internal Server Error
- 201 Created

**Example Response:**

```typescript
{
  id: 4,
  name: "New Course"
}
```

## Validation

The validation schemas for the course routes are defined in courses.validator.ts.

## Course ID Schema

Validates the path parameter for getting a course by ID.

```typescript
import { z } from "zod";

export const courseIdSchema = z.object({
  params: z.object({
    id: z.number({ message: "id must be a number" }),
  }),
  body: z.object({}),
  query: z.object({}),
});
```

## Create Course Schema

Validates the request body for creating a new course.

```typescript
import { z } from "zod";

export const createCourseSchema = z.object({
  body: z.object({
    name: z.string().nonempty({ message: "Course name cannot be empty" }),
  }),
});
```