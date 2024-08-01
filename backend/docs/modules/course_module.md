# Course module

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

`/api/v1/course`

## List all courses

**Endpoint:** `GET /`

**Description:** Get a list of all courses

**Body response:**

```typescript
const body: Course[]

interface Course {
  id: string
  name: string
  isActive: Boolean
  isInternship: Boolean
  priorityIndex: number
  requiredHours: number
}
```

**Zod schema:**

```typescript
const getCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No courses found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a single course

**Endpoint:** `GET /:courseId`

**Path Parameters:**

- `courseId`: Unique identifier for a competence track

**Description:** Get a course by ID

**Body response:**

```typescript
interface Course {
  id: string
  name: string
  isActive: Boolean
  isInternship: Boolean
  priorityIndex: number
  requiredHours: number
}
```

**Zod schema:**

```typescript
const getCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Course not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new course

**Endpoint:** `POST /`

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Create a new course

**Body response:**

```typescript
interface Course {
  name: string
  isActive: Boolean
  isInternship: Boolean
  requiredHours: number
}
```

**Zod schema:**

```typescript
const createCourseValidator = z.object({
  body: z.object({
    name: z.string({ message: "Course name cannot be empty" }),
    isActive: z.boolean(),
    isInternship: z.boolean(),
    requiredHours: z.number(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - Course with that name already exists
- 201 Created

## Update a course

**Endpoint:** `PUT /:courseId`

**Permissions:** Teacher and SuperAdmin

**Path Parameters:**

- `courseId`: Unique identifier for a competence track

**Description:** Update a course's details by course ID

**Body response:**

```typescript
interface Course {
  name: string
  isActive: Boolean
  isInternship: Boolean
  requiredHours: number
}
```

**Zod schema:**

```typescript
const updateCourseValidator = z.object({
  body: z.object({
    name: z.string().optional(),
    isActive: z.boolean().optional(),
    isInternship: z.boolean().optional(),
    requiredHours: z.number(),
  }),
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Course with that ID not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Delete a course

**Endpoint:** `DELETE /:courseId`

**Permissions:** Teacher and SuperAdmin

**Path Parameters:**

- `courseId`: Unique identifier for a competence track

**Description:** Delete a course by it's ID

**Zod schema:**

```typescript
const getCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No course found with that ID
- 401 Unauthorized
  - Not logged in
- 200 OK
