# Project module

`/api/v1/project`

## List all projects

**Endpoint:** `GET /`

**Path parameters:**

**Description:** Retrieves a list of all projects.

**Body response:**

```typescript
const body: Project[]

interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: [{ lang: string; name: string }]
  projectMembers: [
    {
      userId: string
      firstName: string
      lastName: string
      email: string
      roles: Roles[]
      status: ProjectMemberStatus
      joinedAt: Date
      leftAt: Date
    },
  ]
  isUnderNDA: boolean
  openPositionsOnProject: [
    {
      role: Roles
      skills: Skills[]
      count: number
    },
  ]
  skillsInProject: Skills[]
  startDate: Date
  endDate: Date
  projectPhases: [
    {
      id: string
      phase: number
      startDate: Date
      endDate: Date
      projectId: string
      projectMembers: [
        {
          joinedAt: Date
          leftAt: Date
          user: {
            id: string
            firstName: string
            lastName: string
            email: string
          }
          roles: [
            {
              role: { name: string }
            },
          ]
        },
      ]
    },
  ]
}
```

```typescript
enum ProjectType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
}

enum ProjectStatus {
  UPCOMING = 'UPCOMING',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
}

enum ProjectMemberStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get project by ID

**Endpoint:** `GET /:projectId`

**Path Parameters:**

- `projectId`: The unique identifier of the project

**Body Response:**

```typescript
interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: [{ lang: string; name: string }]
  projectMembers: [
    {
      userId: string
      firstName: string
      lastName: string
      email: string
      roles: Roles[]
      status: ProjectMemberStatus
      joinedAt: Date
      leftAt: Date
    },
  ]
  isUnderNDA: boolean
  openPositionsOnProject: [
    {
      role: Roles
      skills: Skills[]
      count: number
    },
  ]
  skillsInProject: Skills[]
  startDate: Date
  endDate: Date
  projectPhases: [
    {
      id: string
      phase: number
      startDate: Date
      endDate: Date
      projectId: string
      projectMembers: [
        {
          joinedAt: Date
          leftAt: Date
          user: {
            id: string
            firstName: string
            lastName: string
            email: string
          }
          roles: [
            {
              role: { name: string }
            },
          ]
        },
      ]
    },
  ]
}
```

```typescript
enum ProjectType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
}

enum ProjectStatus {
  UPCOMING = 'UPCOMING',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
}

enum ProjectMemberStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Project not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a project by user ID

**Endpoint:** `GET /user/:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Description:** Fetches all projects a user is a part of

**Body response:**

```typescript
const body: Project[]

interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: [{ lang: string; name: string }]
  projectMembers: [
    {
      userId: string
      firstName: string
      lastName: string
      email: string
      roles: Roles[]
      status: ProjectMemberStatus
      joinedAt: Date
      leftAt: Date
    },
  ]
  isUnderNDA: boolean
  openPositionsOnProject: [
    {
      role: Roles
      skills: Skills[]
      count: number
    },
  ]
  skillsInProject: Skills[]
  startDate: Date
  endDate: Date
  projectPhases: [
    {
      id: string
      phase: number
      startDate: Date
      endDate: Date
      projectId: string
      projectMembers: [
        {
          joinedAt: Date
          leftAt: Date
          user: {
            id: string
            firstName: string
            lastName: string
            email: string
          }
          roles: [
            {
              role: { name: string }
            },
          ]
        },
      ]
    },
  ]
}
```

```typescript
enum ProjectType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
}

enum ProjectStatus {
  UPCOMING = 'UPCOMING',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
}

enum ProjectMemberStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
```

**Zod schema:**

```typescript
const getProjectByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get project history by user ID

**Endpoint:** `GET /user/:userId/history`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Description:** Fetches all projects a user is a part of

**Body response:**

```typescript
const body: Project[]

interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: [{ lang: string; name: string }]
  projectMembers: [
    {
      userId: string
      firstName: string
      lastName: string
      email: string
      roles: Roles[]
      status: ProjectMemberStatus
      joinedAt: Date
      leftAt: Date
    },
  ]
  isUnderNDA: boolean
  openPositionsOnProject: [
    {
      role: Roles
      skills: Skills[]
      count: number
    },
  ]
  skillsInProject: Skills[]
  startDate: Date
  endDate: Date
}
```

```typescript
enum ProjectType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
}

enum ProjectStatus {
  UPCOMING = 'UPCOMING',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
}

enum ProjectMemberStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
```

**Zod schema:**

```typescript
const getProjectByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new project

**Endpoint:** `POST /`

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Creates a new project

**Body:**

```typescript
interface Body {
  name: string
  description: string
  isUnderNDA: boolean
  type: ProjectType
  status: ProjectStatus
  startDate: Date
  endDate: Date
  languages: [string]
}
```

```typescript
enum ProjectType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
}

enum ProjectStatus {
  UPCOMING = 'UPCOMING',
  ONGOING = 'ONGOING',
  COMPLETED = 'COMPLETED',
}
```

**Zod Schema:**

```typescript
const createProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    isUnderNDA: z.boolean(),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]),
    status: z.enum([
      ProjectStatus.UPCOMING,
      ProjectStatus.ONGOING,
      ProjectStatus.COMPLETED,
    ]),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    languages: z.string().min(3).max(3).array(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - You do not have the permission to create projects
- 401 Unauthorized
  - Not logged in
- 201 Created

## Start a new project phase

**Endpoint:** `POST /:projectId/start-new-phase`

**Path parameters:**

- `:projectId`: Unique identifier for a project

**Description:** Starts a new phase for a project

**Body:**

```typescript
const body: {
  startDate: Date
}
```

**Zod schema:**

```typescript
const startNewPhaseValidator = z.object({
  body: z.object({
    startDate: z.string().datetime(),
  }),
  params: z.object({
    projectId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Project not found
- 401 Unauthorized
  - Not logged in
- 200 OK
