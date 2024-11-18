# Documentation file structure

Below you will find guidelines for creating documentation for our API. Everyone is expected to follow this, so the documentation stays unified and easy to understand for anyone looking at it.

The document has to contain the details of each route.

## Name of module as the title

Next line is the `URL` for the route

`/api/v1/module_name`

Example: `/api/v1/project`

## Name of endpoint

**Endpoint:** `TYPE /route`

Examples: `GET /`, `GET /:projectId`

**Path parameters:** If path contains a parameter state it here.

- `projectId`: The unique identifier of the project (UUID)

**Description:** Describe what the route does

**Response:** List possible responses with their respective error codes

- 500 Internal Server Error
- 404 Not Found
  - Project not found / Project with that ID not found
- 400 Bad Request
  - Project with the name already exists
- 200 OK

**Body response:** State the type of response returned

- Response will always return an array

Create interfaces for the data returned. This way it is easy to understand the type and structure of the data returned.

```typescript
// Response will be an array of projects
const body: Project[]

interface Project {
  // Basic information
  id: string
  name: string
  description: string
  isUnderNDA: boolean
  languages: string[]

  // Members
  projectMembers: ProjectMember[
```

This has been split due to `projectMembers` containing a list of `ProjectMember` objects.

```typescript
interface ProjectMember {
  id: string
  firstName: string
  lastName: string
  email: string
  role: Role

  status: ProjectMemberStatus
  joinedAt: string // ISO date in string format
  leftAt: string // ISO date in string format
}
```

```typescript
  ]

  // Opens positions and skills
  openPositionsOnProject: OpenPositionsOnProject[]
  skillsInProject: string[]

  // Dates
  startDate: string // ISO date in string format
  endDate: string // ISO date in string format
  projectPhases: ProjectPhase[]
}

interface OpenPositionOnProject {
  id: string
  role: string
  skills: string[]
  count: number
}

interface ProjectPhase {
  id: string

  phase: number
  projectMembers: ProjectMember[]

  startDate: string // ISO date in string format
  endDate: string | null // ISO date in string format
}

enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
```

**Zod schema:** **Always** include `Zod` schema if it is used on the route.

```typescript
// Zod Schema
const schema = {
  name: z.string().min(2).max(40),
  description: z.string().min(0).max(150),
  scope: z.enum(['INTERNAL', 'EXTERNAL']),
  managerId: z.string().optional(),
  ownerId: z.string(),
  status: z.enum(['OPEN', 'ONGOING', 'COMPLETED']),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  languages: z.string().min(3).max(3).array(), // [eng , fin, swe]
}
```

### Submodules

Submodules should be mentioned here if there are any. There should also be a link to the documentation.
