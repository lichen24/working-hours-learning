# Project Module

`/api/v1/project`

## List Projects

**Endpoint:** `GET /`

**Description:** Retrieves a list of all projects.

**Response:**

- 500 Internal Server Error
- 200 OK

**Body Response:**

- Response will always return an array (if no errors occur)

```typescript
// Response will be an array of projects
const body: Project[]

interface Project {
  // Basic information
  id: string
  name: string
  description: string
  isUnderNDA: boolean
  languages: string[] // Languages in readable format

  // Members
  projectMembers: ProjectMember[]

  // Opens positions and skills
  openPositionsOnProject: OpenPositionsOnProject[]
  skillsInProject: string[]

  // Dates
  startDate: string // ISO date in string format
  endDate: string // ISO date in string format
  projectPhases: ProjectPhase[]
}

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

## Get Project by ID

**Endpoint:** `GET /:projectId`

**Path Parameters:**

- `projectId`: The unique identifier of the project (UUID)

**Response Body:**

```typescript
// Response will be a single project
const body: Project

interface Project {
  // Basic information
  id: string
  name: string
  description: string
  isUnderNDA: boolean
  languages: string[] // Languages in readable format

  // Members
  projectMembers: ProjectMember[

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
  startDate: string // ISO date in string format
  endDate: string // ISO date in string format
}

enum ProjectMemberStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

## Add New Project

**Endpoint:** `POST /`

**Body:**

```typescript
interface ProjectCreate {
    name: string
    description: string
    scope: ProjectScope
    status: ProjectStatus
    startDate: string // ISO date format
    endDate: string // ISO date format
    languages: string[] // Use the ISO two-letter standard https://www.loc.gov/standards/iso639-2/php/code_list.php
}

enum ProjectScope = {
    INTERNAL = "INTERNAL",
    EXTERNAL = "EXTERNAL",
}

enum ProjectStatus = {
    UPCOMING = "UPCOMING",
    ONGOING = "ONGOING",
    COMPLETED = "COMPLETED",
}

// Zod Schema
const schema = {
  name: z.string().min(2).max(40),
  description: z.string().min(0).max(150),
  scope: z.enum(["INTERNAL", "EXTERNAL"]),
  managerId: z.string().optional(),
  ownerId: z.string(),
  status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  languages: z.string().min(2).max(2).array(), // [en , fi]
}
```

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - You do not have the permission to create projects
- 400 Bad Request
- 404 Not Found
- 200 OK
