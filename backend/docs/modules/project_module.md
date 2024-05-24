# Project Module

`/api/v1/project`

## List Projects

**Endpoint:** `GET /`

**Description:** Retrieves a list of all projects.

**Response:**

- 500 Internal Server Error
- 200 OK

**Example Response:**

- Response will always return an array, **expect** when an error occurs

```json
[
  {
    "id": "bcc2f8c8-9f6a-4adf-ae07-a5ef7fda888a",
    "name": "Mendelevium",
    "description": "Amet laboriosam substantia cotidie. Amo deleo vere aveho tergum spiritus aurum. ",
    "logoUrl": "http://localhost:3001/api/v1/project/logo/bcc2f8c8-9f6a-4adf-ae07-a5ef7fda888a",
    "projectManager": null,
    "projectOwner": {
      "id": "ee24a689-02a5-4ea6-8a12-814835b95adf",
      "firstName": "Candy",
      "lastName": "ADMIN",
      "email": "admin@turkuamk.fi"
    },
    "projectMembers": [],
    "openPositionsOnProject": [],
    "skillsInProject": [],
    "startDate": "2023-11-21T00:00:00.000Z",
    "endDate": "2023-11-21T00:00:00.000Z",
    "projectPhase": 2
  }
]
```

## Get Project by ID

**Endpoint:** `GET /:projectId`

**Path Parameters:**

- `projectId`: The unique identifier of the project (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

**Example Response:**
```json
{
    "id": "bcc2f8c8-9f6a-4adf-ae07-a5ef7fda888a",
    "name": "Mendelevium",
    "description": "Amet laboriosam substantia cotidie. Amo deleo vere aveho tergum spiritus aurum. ",
    "logoUrl": "http://localhost:3001/api/v1/project/logo/bcc2f8c8-9f6a-4adf-ae07-a5ef7fda888a",
    "projectManager": null,
    "projectOwner": {
        "id": "ee24a689-02a5-4ea6-8a12-814835b95adf",
        "firstName": "Candy",
        "lastName": "ADMIN",
        "email": "admin@turkuamk.fi"
    },
    "projectMembers": [],
    "openPositionsOnProject": [],
    "skillsInProject": [],
    "startDate": "2023-11-21T00:00:00.000Z",
    "endDate": "2023-11-21T00:00:00.000Z",
    "projectPhase": 2
}
```

## Add New Project

**Endpoint:** `POST /`

**Body:**

```typescript
{
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    scope: z.enum(["INTERNAL", "EXTERNAL"]),
    managerId: z.string().optional(),
    ownerId: z.string(),
    status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
    start: z.string(),
    end: z.string(),
    languages: z.string().min(2).max(2).array(),
    logo: z.any(), //Multipart form file
}
```

**Response:**

- 500 Internal Server Error
- 403 Forbidden
    - You do not have the permission to create projects
- 400 Bad Request
- 404 Not Found
- 200 OK

