# Application Module

`/api/v1/application`

## Create Application

**Endpoint:** `POST /`

Description: Creates a new application for a project.

**Middleware:**

- `authMiddleware.verifyOrThrow`
- `validator(applicationValidator.createApplicationValidation)`

**Body:**

```typescript
{
  projectId: string,
  roleId: string,
  skillId: string,
  courseId: string,
  priority: number,
  body: string
}
```

**Responses:**

- 201 Created
- 400 Bad Request
- 403 Forbidden

**Errors:**

- 400
- 403

## Get Application

**Endpoint:** `GET /`

Description: Retrieves applications based on specified filters.

**Middleware:**

- `authMiddleware.verifyOrThrow`
- `validator(applicationValidator.getApplicationValidation)`

**Query Parameters:**

- projectId
- roleId
- applicantId
- courseId
- enrollmentYear
- status

**Responses:**

- 200 OK
- 400 Bad Request
- 403 Forbidden

**Errors:**

- 400
- 403

## Service Functions

## `applicationService.createApplication`

Creates a new application in the database.

**Parameters:**

- projectId
- applicantId
- roleId
- skillId
- courseId
- priority
- body
- appliedAt
- status

**Returns:**

- `void`

## `applicationService.findApplicationByFilter`

Finds applications based on the specified filter.

**Parameters:**

- `filter`: IApplicationFilter

**Returns:**

- `Array` of applications with detailed information about each application.

## `applicationService.isUserInActiveCourse`

Checks if a user is enrolled in an active course.

**Parameters:**

- `userId`
- `courseId`

**Returns:**

- `boolean`: True if the user is enrolled in the course, false otherwise.

## `applicationService.getProjectPositionsOpenCount`

Gets the count of open positions in a project for a specific role.

**Parameters:**

- `projectId`
- `roleId`

**Returns:**

- `number`: The number of open positions for the specified role in the project.

## Validators

## `applicationValidator.createApplicationValidation`

Validates the body of the create application request.

**Schema:**

```typescript
const createApplicationValidation = z.object({
  body: z.object({
    projectId: z.string().uuid(),
    roleId: z.string().uuid(),
    skillId: z.string().uuid(),
    courseId: z.string().uuid(),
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

## `applicationValidator.getApplicationValidation`

Validates the query parameters of the get application request.

**Schema:**

```typescript
const getApplicationValidation = z.object({
  query: z.object({
    projectId: z.string().optional(),
    roleId: z.string().optional(),
    applicantId: z.string().optional(),
    courseId: z.string().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator.optional(),
    status: z.enum(["REJECTED", "OPEN", "ACCEPTED"], {}).optional(),
  }),
})
```