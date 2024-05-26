# Application Module

`/api/v1/application`

## Create Application

**Endpoint:** `POST /`

Description: Creates a new application for a project.

**Body:**

```typescript
{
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
        .max(150, '"body" must be less than or equal to 150 characters.')
}
```

**Responses:**

- 201 Created
- 400 Bad Request
- 403 Forbidden

## Get Application

**Endpoint:** `GET /`

Description: Retrieves applications based on specified filters.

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
