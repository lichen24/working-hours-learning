# Peer Assessment Module

`/api/v1/peer-assessments`

## List Peer Assessments

**Endpoint:** `GET /`

**Description:** Retrieves a list of all peer assessments.

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 200 OK

**Example Response:**

```json
[
  {
    "id": "c27e4b5f-a529-4d3c-9b8e-7f2a8b6c9d3a",
    "assesserId": "d3b1ac12-4a9f-4b64-8c7e-5d3f78c2a69b",
    "assessedId": "3f2935b7-52a1-4bc0-bc97-db215d7996e4",
    "courseId": "4e58dcb1-6f39-48e1-b5c7-14f27d2d57e8",
    "projectId": "2ba5d9e7-ef2b-4d3b-bf5a-7d3b8e8c4a6c",
    "activeGrade": 5,
    "attendanceGrade": 2,
    "performanceGrade": 3,
    "technicalGrade": 4,
    "softSkillsGrade": 3,
    "describeGrade": 4,
    "positiveText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    "negativeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "workAgainGrade": 5,
    "freeWord": null
  },
  {
    "id": "a16e7d3a-965d-4a1c-923e-c3b95ed6b8a2",
    "assesserId": "f5b2c3d4-791e-4c2b-9a47-1d3e2e3b4d5c",
    "assessedId": "9d2b4e7c-8f5e-4b6c-a7e3-9f9a6c1d8c4e",
    "courseId": "2b7c9f4e-1d4b-4d2a-89e6-7c4e8b6a3d5f",
    "projectId": "8d1b2e7c-5a6b-4d2e-8f3e-9b7d6c4e1a8f",
    "activeGrade": 3,
    "attendanceGrade": 5,
    "performanceGrade": 2,
    "technicalGrade": 4,
    "softSkillsGrade": 5,
    "describeGrade": 1,
    "positiveText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "negativeText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur",
    "workAgainGrade": 2,
    "freeWord": null
  }
]
```

## Get Peer Assessment by ID

**Endpoint:** `GET /:id`

**Path Parameters:**

- `id`: The unique identifier of the peer assessment (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 200 OK

**Example Response:**

```json
{
  "id": "a18e6b4d-e728-4d3f-9b87-735e6e8a3c2f",
  "assesserId": "d5a3bc14-79f2-4c3d-80de-2e6f78c3a1b9",
  "assessedId": "6d1854c9-52a3-4df0-bca9-bdb35d7987d4",
  "courseId": "6e49bcb0-7f39-48d2-c5f9-25e28d3c57d7",
  "projectId": "4ad4d9e8-df3b-4e6a-bf8a-9e4b7d8d3c4d",
  "activeGrade": 4,
  "attendanceGrade": 5,
  "performanceGrade": 2,
  "technicalGrade": 3,
  "softSkillsGrade": 1,
  "describeGrade": 4,
  "positiveText": "Mauris in aliquam sem fringilla ut morbi tincidunt augue interdum velit",
  "negativeText": "Purus in mollis nunc sed id semper risus in hendrerit gravida rutrum",
  "workAgainGrade": 3,
  "freeWord": null
}
```

## Get Peer Assessments by Assesser ID

**Endpoint:** `GET /assesser/:id`

**Path Parameters:**

- `id`: The unique identifier of the assesser (UUID)

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "id": "c27e4b5f-a529-4d3c-9b8e-7f2a8b6c9d3a",
    "assesserId": "d3b1ac12-4a9f-4b64-8c7e-5d3f78c2a69b",
    "assessedId": "3f2935b7-52a1-4bc0-bc97-db215d7996e4",
    "courseId": "4e58dcb1-6f39-48e1-b5c7-14f27d2d57e8",
    "projectId": "2ba5d9e7-ef2b-4d3b-bf5a-7d3b8e8c4a6c",
    "activeGrade": 5,
    "attendanceGrade": 2,
    "performanceGrade": 3,
    "technicalGrade": 4,
    "softSkillsGrade": 3,
    "describeGrade": 4,
    "positiveText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    "negativeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "workAgainGrade": 5,
    "freeWord": null
  },
  {
    "id": "a16e7d3a-965d-4a1c-923e-c3b95ed6b8a2",
    "assesserId": "f5b2c3d4-791e-4c2b-9a47-1d3e2e3b4d5c",
    "assessedId": "9d2b4e7c-8f5e-4b6c-a7e3-9f9a6c1d8c4e",
    "courseId": "2b7c9f4e-1d4b-4d2a-89e6-7c4e8b6a3d5f",
    "projectId": "8d1b2e7c-5a6b-4d2e-8f3e-9b7d6c4e1a8f",
    "activeGrade": 3,
    "attendanceGrade": 5,
    "performanceGrade": 2,
    "technicalGrade": 4,
    "softSkillsGrade": 5,
    "describeGrade": 1,
    "positiveText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "negativeText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur",
    "workAgainGrade": 2,
    "freeWord": null
  }
]
```

## Get Peer Assessments by Assessed ID

**Endpoint:** `GET /assessed/:id`

**Path Parameters:**

- `id`: The unique identifier of the assessed (UUID)

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "id": "c27e4b5f-a529-4d3c-9b8e-7f2a8b6c9d3a",
    "assesserId": "d3b1ac12-4a9f-4b64-8c7e-5d3f78c2a69b",
    "assessedId": "3f2935b7-52a1-4bc0-bc97-db215d7996e4",
    "courseId": "4e58dcb1-6f39-48e1-b5c7-14f27d2d57e8",
    "projectId": "2ba5d9e7-ef2b-4d3b-bf5a-7d3b8e8c4a6c",
    "activeGrade": 5,
    "attendanceGrade": 2,
    "performanceGrade": 3,
    "technicalGrade": 4,
    "softSkillsGrade": 3,
    "describeGrade": 4,
    "positiveText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    "negativeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "workAgainGrade": 5,
    "freeWord": null
  },
  {
    "id": "a16e7d3a-965d-4a1c-923e-c3b95ed6b8a2",
    "assesserId": "f5b2c3d4-791e-4c2b-9a47-1d3e2e3b4d5c",
    "assessedId": "9d2b4e7c-8f5e-4b6c-a7e3-9f9a6c1d8c4e",
    "courseId": "2b7c9f4e-1d4b-4d2a-89e6-7c4e8b6a3d5f",
    "projectId": "8d1b2e7c-5a6b-4d2e-8f3e-9b7d6c4e1a8f",
    "activeGrade": 3,
    "attendanceGrade": 5,
    "performanceGrade": 2,
    "technicalGrade": 4,
    "softSkillsGrade": 5,
    "describeGrade": 1,
    "positiveText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat",
    "negativeText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur",
    "workAgainGrade": 2,
    "freeWord": null
  }
]
```

## Get Grades Average of Peer Assessments by Course ID

**Endpoint:** `GET /course/:id/grades-average`

**Path Parameters:**

- `id`: The unique identifier of the course (UUID)

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "peerAssessmentId": "d6f4e2b8-15d2-44c1-9a0d-47e9c7e5e0b4",
    "assesserId": "a3f7e9b1-4d9e-45c6-a1d7-67e4c5b2f8d3",
    "assessedId": "b9d8f2e7-39c2-46c8-bd6a-57f6e7c3a5d4",
    "courseId": "e3d7f5a2-57c4-4e9b-82d3-26e8d7c4b6a3",
    "projectId": "c2e4d5b7-49c3-48a8-bd7a-36f5e7d2a4e5",
    "gradesAverage": "3.75",
    "assesserStudentName": "john doe",
    "assessedStudentName": "jane doe"
  },
  {
    "peerAssessmentId": "f8e2d5a7-23c4-4e8b-9a7d-68f4c5e9b6a2",
    "assesserId": "c7d9e8b4-57a1-42c6-a2d4-38f6c7e3b5d7",
    "assessedId": "a4e5d3c7-69b2-46c8-82d7-47f5e6c3a5d3",
    "courseId": "d6f2e7b4-58c1-4d8a-92d3-16e9d7c4b5a6",
    "projectId": "b3e7d6c2-47c5-49a8-bd9a-26f8e7c3a4d5",
    "gradesAverage": "2.50",
    "assesserStudentName": "alice smith",
    "assessedStudentName": "bob brown"
  }
]
```

## Create new Peer Assessment

**Endpoint:** `POST /`

**Body:**

```typescript
{
  assesserId: z.string(),
  assessedId: z.string(),
  courseId: z.string(),
  projectId: z.string(),
  positiveText: z.string(),
  negativeText: z.string(),
  freeWord: z.string().nullish(),
  activeGrade: z.number(),
  attendanceGrade: z.number(),
  performanceGrade: z.number(),
  technicalGrade: z.number(),
  softSkillsGrade: z.number(),
  describeGrade: z.number(),
  workAgainGrade: z.number(),
}
```

**Response:**

- 500 Internal Server Error
- 400 Bad Request
- 201 Created
