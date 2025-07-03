# Project Module

`/api/v1/project`

## Fetch all projects

### Endpoint

`GET` `/`

### Query Parameters

**Optional:**

- status: [ProjectStatus](enums.md#ProjectStatus)

### Permissions

- Admin and up

### Validator

- [getAllProjectsValidator](validators.md#getAllProjectsValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No projects found
- 500 **Internal Server Error**

#### Response Body:

`Project[]`

```ts
interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: LanguageOnProject[]
  projectMembers: ProjectMemberOnProject[]
  isUnderNDA: boolean
  openPositionsOnProject: OpenPositionOnProject[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: PhaseOnProject[]
}
```

- type: [ProjectType](enums.md#ProjectType)
- status: [ProjectStatus](enums.md#ProjectStatus)
- languages: [LanguageOnProject](subtypes.md#LanguageOnProject)
- projectMembers: [ProjectMemberOnProject](subtypes.md#ProjectMemberOnProject)
- openPositionsOnProject: [OpenPositionOnProject](subtypes.md#OpenPositionOnProject)
- projectPhases: [PhaseOnProject](subtypes.md#PhaseOnProject)

## Fetch all project notes

### Endpoint

`GET` `/project-notes`

### Permissions

- PM and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No project notes found
- 500 **Internal Server Error**

#### Response Body:

`ProjectNote[]`

```ts
interface ProjectNote {
  projectId: string
  note: string
  noteId: string
  createdAt: Date
  editedAt: Date
}
```

## Fetch a project by ID

### Endpoint

`GET` `/:projectId`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- Admin and up

### Validator

- [getProjectByIdValidator](validators.md#getProjectByIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Project not found
- 500 **Internal Server Error**

#### Response Body:

`Project`

```ts
interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: LanguageOnProject[]
  projectMembers: ProjectMemberOnProject[]
  isUnderNDA: boolean
  openPositionsOnProject: OpenPositionOnProject[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: PhaseOnProject[]
}
```

- type: [ProjectType](enums.md#ProjectType)
- status: [ProjectStatus](enums.md#ProjectStatus)
- languages: [LanguageOnProject](subtypes.md#LanguageOnProject)
- projectMembers: [ProjectMemberOnProject](subtypes.md#ProjectMemberOnProject)
- openPositionsOnProject: [OpenPositionOnProject](subtypes.md#OpenPositionOnProject)
- projectPhases: [PhaseOnProject](subtypes.md#PhaseOnProject)

## Fetch project notes for the current week

### Endpoint

`GET` `/project-notes/current-week`

### Permissions

- PM and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No project notes found for current week
- 500 **Internal Server Error**

#### Response Body:

`ProjectNote[]`

```ts
interface ProjectNote {
  projectId: string
  note: string
  noteId: string
  createdAt: Date
  editedAt: Date
}
```

## get Count Of Open Positions

### Endpoint

`GET` `/open/position-count`

### Permissions

- Admin and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response body:

```ts
{
  count: number
}
```

---

## Fetch project notes by project ID

### Endpoint

`GET` `/project-notes/:projectId`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- PM and up

### Validator

- [getProjectByIdValidator](validators.md#getProjectByIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No project notes found for project
- 500 **Internal Server Error**

#### Response Body:

`ProjectNote[]`

```ts
interface ProjectNote {
  projectId: string
  note: string
  noteId: string
  createdAt: Date
  editedAt: Date
}
```

## Fetch projects by user ID

### Endpoint

`GET` `/user/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Admin and up

### Validator

- [getProjectByUserIdValidator](validators.md#getProjectByUserIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No projects found for user
- 500 **Internal Server Error**

#### Response Body:

`Project[]`

```ts
interface Project {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  languages: LanguageOnProject[]
  projectMembers: ProjectMemberOnProject[]
  isUnderNDA: boolean
  openPositionsOnProject: OpenPositionOnProject[]
  skillsInProject: string[]
  startDate: Date
  endDate: Date
  projectPhases: PhaseOnProject[]
}
```

- type: [ProjectType](enums.md#ProjectType)
- status: [ProjectStatus](enums.md#ProjectStatus)
- languages: [LanguageOnProject](subtypes.md#LanguageOnProject)
- projectMembers: [ProjectMemberOnProject](subtypes.md#ProjectMemberOnProject)
- openPositionsOnProject: [OpenPositionOnProject](subtypes.md#OpenPositionOnProject)
- projectPhases: [PhaseOnProject](subtypes.md#PhaseOnProject)

## Fetch project history by user ID

### Endpoint

`GET` `/user/:userId/history`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Admin and up

### Validator

- [getProjectByUserIdValidator](validators.md#getProjectByUserIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No project history found
- 500 **Internal Server Error**

#### Response Body:

`ProjectHistory[]`

```ts
interface ProjectHistory {
  id: string
  name: string
  description: string
  type: ProjectType
  status: ProjectStatus
  isUnderNDA: boolean
  languages: LanguageOnProjectHistory[]
  projectMembers: ProjectMember[]
  startDate: Date
  endDate: Date | null
}
```

- type: [ProjectType](enums.md#ProjectType)
- status: [ProjectStatus](enums.md#ProjectStatus)
- languages: [LanguageOnProjectHistory](subtypes.md#LanguageOnProjectHistory)
- projectMembers: [ProjectMember](subtypes.md#ProjectMember)

## Create a new project

### Endpoint

`POST` `/`

### Permissions

- Admin and up

### Validator

- [createProjectValidator](validators.md#createProjectValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Add a user to a project phase

### Endpoint

`POST` `/:projectPhaseId/add`

### Path Parameters

- `:projectPhaseId` - the UUID of a project phase

### Permissions

- Admin and up

### Validator

- [addStudentOnProjectValidator](validators.md#addStudentOnProjectValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 409 **Conflict**
  - User is already in this project
- 500 **Internal Server Error**

## Start a new phase for a project

### Endpoint

`POST` `/:projectId/start-new-phase`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- Admin and up

### Validator

- [startNewPhaseValidator](validators.md#startNewPhaseValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Project not found
- 500 **Internal Server Error**
  - No phases found. A project should always have a phase

## Create a project note

### Endpoint

`POST` `/:projectId`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- Admin and up

### Validator

- [addNotesOnProjectValidator](validators.md#addNotesOnProjectValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Update a project (without changing language)

### Endpoint

`PUT` `/:projectId`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- Admin and up

### Validator

- [updateProjectValidator](validators.md#updateProjectValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Project not found
- 500 **Internal Server Error**

## Update a project note

### Endpoint

`PUT` `/project-notes/:noteId`

### Path Parameters

- `:noteId` - the UUID of a project note

### Permissions

- Admin and up

### Validator

- [updateProjectNotesValidator](validators.md#updateProjectNotesValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record (findUniqueOrThrow)
- 500 **Internal Server Error**

## Remove a student from a project phase

### Endpoint

`DELETE` `/:projectPhaseId/remove`

### Path Parameters

- `:projectPhaseId` - the UUID of a project phase

### Permissions

- Admin and up

### Validator

- [addStudentOnProjectValidator](validators.md#addStudentOnProjectValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record (findFirstOrThrow)
- 500 **Internal Server Error**

## Delete a project by ID

### Endpoint

`DELETE` `/:projectId`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- Admin and up

### Validator

- [getProjectByIdValidator](validators.md#getProjectByIdValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Project not found
- 500 **Internal Server Error**

## Delete a project note by note ID

### Endpoint

`DELETE` `/project-notes/:noteId`

### Path Parameters

- `:noteId` - the UUID of a project note

### Permissions

- Admin and up

### Validator

- [deleteProjectNotesValidator](validators.md#deleteProjectNotesValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record (findUniqueOrThrow)
- 500 **Internal Server Error**
