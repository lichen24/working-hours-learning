# Application Module

`/api/v1/application`

## Create Application

**Endpoint:** `POST /`

Description: Creates a new application for a project.

**Middleware:**

- Authentication middleware (verifyOrThrow)
- Zod validator

**Body:**

```typescript
// The body interface
const body: ApplicationCreate

interface ApplicationCreate {
  openPositionId: string
  priority: number
  body: string
}

// Zod Schema
const createApplicationValidation = z.object({
  body: z.object({
    openPositionId: z.string().uuid(),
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

**Responses:**

- 201 Created
- 400 Bad Request
- 403 Forbidden


## Get Application

**Endpoint:** `GET /:applicationId`

Description: Retrieves applications based on specified filters.

**Middleware:**

- Authentication middleware (verifyOrThrow)
- Zod validator

**Path Parameters:**

- `applicationId`: The unique identifier of the application (UUID)

**Responses:**

- 200 OK
- 400 Bad Request
- 403 Forbidden

**Errors:**

- 400
- 403
