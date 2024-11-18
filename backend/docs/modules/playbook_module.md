# Playbook module

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

`/api/v1/playbook`

## List all playbooks

**Endpoint:** `GET /`

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Fetches all existing playbooks

**Body response:**

```typescript
const body: Playbook[]

interface Playbook {
  id: string
  semester: SEMESTER[]
  isIntern: boolean
  accepted: boolean
  courseId: string
  studentId: string
  internshipLength: number
  createdAt: Date
}
```

```typescript
enum Semester {
  AUTUMN = 'AUTUMN',
  SPRING = 'SPRING',
  SUMMER = 'SUMMER',
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No playbook entries found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Fetch a single playbook

**Endpoint:** `GET /:playbookId`

**Path parameters:**

- `:playbookId`: Unique identifier for a playbook

**Description:** Fetches a single playbook using playbookId

**Body response:**

```typescript
interface Playbook {
  id: string
  semester: SEMESTER[]
  isIntern: boolean
  accepted: boolean
  courseId: string
  studentId: string
  internshipLength: number
  createdAt: Date
}
```

```typescript
enum Semester {
  AUTUMN = 'AUTUMN',
  SPRING = 'SPRING',
  SUMMER = 'SUMMER',
}
```

**Zod schema:**

```typescript
const getPlaybookByIdValidator = z.object({
  params: z.object({
    playbookId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No playbook entry with this ID
- 401 Unauthorized
  - Not logged in
- 200 OK

## Fetch a playbook based on user ID

**Endpoint:** `GET /student/:studentId`

**Path parameters:**

- `:studentId`: Unique identifier for a user

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Fetches playbook for a single user

**Body response:**

```typescript
const body: Playbook[]

interface Playbook {
  id: string
  semester: SEMESTER[]
  isIntern: boolean
  accepted: boolean
  courseId: string
  studentId: string
  internshipLength: number
  createdAt: Date
}
```

```typescript
enum Semester {
  AUTUMN = 'AUTUMN',
  SPRING = 'SPRING',
  SUMMER = 'SUMMER',
}
```

**Zod schema:**

```typescript
const getPlaybookByStudentIdValidator = z.object({
  params: z.object({
    studentId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Playbook entry not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## List all playbooks on a course

**Endpoint:** `GET /course/:courseId`

**Path parameters:**

- `:courseId`: Unique identifier for a course

**Description:** Fetches all playbooks on a course specified by course ID

**Body response:**

```typescript
const body: Playbook[]

interface Playbook {
  id: string
  semester: SEMESTER[]
  isIntern: boolean
  accepted: boolean
  courseId: string
  studentId: string
  internshipLength: number
  createdAt: Date
}
```

```typescript
enum Semester {
  AUTUMN = 'AUTUMN',
  SPRING = 'SPRING',
  SUMMER = 'SUMMER',
}
```

**Zod schema:**

```typescript
const getPlaybookByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Playbook entry not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new playbook entry

**Endpoint:** `POST /`

**Description:** Creates a new playbook entry

**Body:**

```typescript
interface Body {
  accepted: boolean
  internshipLength: number // optional
}
```

**Zod schema:**

```typescript
const createPlaybookValidator = z.object({
  body: z.object({
    accepted: z.boolean(),
    internshipLength: z.number().optional(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 409 Conflict
  - Playbook has already been returned
- 403 Bad Request
  - Playbook hasn't been fully filled
  - Internship length must be selected
  - Not an intern
- 401 Unauthorized
  - Not logged in
- 201 Created

## Update a user playbook as admin

**Endpoint:** `PUT /:playbookId`

**Path parameters:**

- `:playbookId`: Unique identifier for a playbook

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Updates a single playbook, more specifically internship length

**Body:**

```typescript
interface Body {
  internshipLength: number
}
```

**Zod schema:**

```typescript
const updatePlaybookByIdValidator = z.object({
  body: z.object({
    internshipLength: z.number(),
  }),
  params: z.object({
    playbookId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Playbook entry not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Delete a playbook entry

**Endpoint:** `DELETE /:playbookId`

**Path parameters:**

- `:playbookId`: Unique identifier for a playbook

**Permissions:** Admin, Teacher, SuperAdmin

**Description:** Deletes an existing playbook

**Zod schema:**

```typescript
const getPlaybookByIdValidator = z.object({
  params: z.object({
    playbookId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Playbook entry not found
- 401 Unauthorized
  - Not logged in
- 200 OK
