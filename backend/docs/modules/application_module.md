# Application module

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

`/api/v1/application`

## List all applications

**Endpoint:** `GET /`

**Permissions:** Admin, Teacher, SuperAdmin

**Description:** Fetches a list of all applications

**Body response:**

```typescript
const body: Application[]

interface Application {
  id: string
  status: ApplicationStatus
  body: string
  priority: number
  appliedAt: Date
  applicant: {
    id: string
    firstName: string
    lastName: string
    email: string
    bio: string
  }
  project: {
    id: string
    name: string
  }
  role: {
    id: string
    name: string
  }
}
```

```typescript
enum ApplicationStatus {
  OPEN = 'OPEN',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
}
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 OK

## Fetch an application by user ID

**Endpoint:** `GET /user/:userId`

**Path Parameters:**

- `:userId`: Unique identifier for a user

**Description:** Retrieves all applications for a user

**Body Response:**

```typescript
interface Application {
  id: string
  status: ApplicationStatus
  body: string
  priority: number
  appliedAt: Date
  applicant: {
    id: string
    firstName: string
    lastName: string
    email: string
    bio: string
  }
  project: {
    id: string
    name: string
  }
  role: {
    id: string
    name: string
    type: string
  }
}
```

```typescript
enum ApplicationStatus {
  OPEN = 'OPEN',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
}
```

**Zod Schema:**

```typescript
const getApplicationsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  query: z.object({
    status: z
      .enum([
        ApplicationStatus.OPEN,
        ApplicationStatus.ACCEPTED,
        ApplicationStatus.REJECTED,
      ])
      .optional(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No applications found for user!
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
  - Request validation failed
- 200 OK

## Fetch an application by ID

**Endpoint:** `GET /:applicationId`

**Path Parameters:**

- `applicationId`: Unique identifier for an application

**Description:** Retrieves a single application

**Body Response:**

```typescript
interface Application {
  id: string
  status: ApplicationStatus
  body: string
  priority: number
  appliedAt: Date
  applicant: {
    id: string
    firstName: string
    lastName: string
    email: string
    bio: string
  }
  project: {
    id: string
    name: string
  }
  role: {
    id: string
    name: string
  }
}
```

```typescript
enum ApplicationStatus {
  OPEN = 'OPEN',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
}
```

**Zod Schema:**

```typescript
const getApplicationValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Application not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
  - Request validation failed
- 200 OK

## Fetch applications for a project

**Endpoint:** `GET /project/:projectId`

**Path Parameters:**

- `:projectId`: Unique identifier for a project

**Description:** Retrieves a list of applications for a project

**Body Response:**

```typescript
interface Application {
  id: string
  status: ApplicationStatus
  body: string
  priority: number
  appliedAt: Date
  applicant: {
    id: string
    firstName: string
    lastName: string
    email: string
    bio: string
  }
  project: {
    id: string
    name: string
  }
  role: {
    id: string
    name: string
    type: string
  }
}
```

```typescript
enum ApplicationStatus {
  OPEN = 'OPEN',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
}
```

**Zod Schema:**

```typescript
const getApplicationByProjectId = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Project not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
  - Request validation failed
- 200 OK

## Create a new application for a project

**Endpoint:** `POST /`

**Description:** Creates a new application on a project

**Body:**

```typescript
interface Application {
  openPositionId: string
  id: string
  priority: number
  body: string
  status: ApplicationStatus
  appliedAt: Date
  applicantId: string // remove after fixing include
  projectId: string // remove after fixing include
  roleId: string
  applicant: {
    id: string
    firstName: string
    lastName: string
    email: string
    studentProfile: {
      id: string
      hasGraduated: Boolean
      enrollmentYear: number
      studyTrackId: string
      competenceTrackId: string
    }
  }
  project: {
    id: string
    name: string
  }
  role: {
    id: string
    name: string
  }
}
```

```typescript
enum ApplicationStatus {
  OPEN = 'OPEN',
  REJECTED = 'REJECTED',
  ACCEPTED = 'ACCEPTED',
}
```

**Zod Schema:**

```typescript
const createApplicationValidator = z.object({
  body: z.object({
    openPositionId: z.string(),
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(150, '"body" must be less than or equal to 150 characters.'),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Open position not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - You must be on a course to apply to projects
- 200 OK
