# Self Assessment Module

`/api/v1/self-assessments`

## List Self Assessments

**Endpoint:** `GET /`

**Description:** Retrieves a list of all self assessments.

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 200 OK

**Example Response:**

```json
[
  {
    "id": "e7a9f3f3-68a1-4d4f-bb69-f4b1a9f7c6d7",
    "userId": "d25f9b77-6e5a-4db1-9c5d-5b2b9a96f2b0",
    "courseId": "ad7b04a3-7e88-4e6c-bd74-839f2a9c88e0",
    "projectId": "c9a3f49e-55db-4872-84f6-9b56dbb42c19",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 5,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 4,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 3,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 5,
    "overallGrade": 4,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  },
  {
    "id": "c5dc8674-2d46-4c84-b2d1-950bd447e74d",
    "userId": "3f876422-0f1b-4d67-a8a0-58924a3a57c6",
    "courseId": "82e3e9b3-1fa4-41b2-86cd-7db38b781b38",
    "projectId": "a421d0fd-bf18-4e0d-90d0-18cf5e256548",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": null
  }
]
```

## Get Self Assessment by ID

**Endpoint:** `GET /:id`

**Path Parameters:**

- `id`: The unique identifier of the self assessment (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 200 OK

**Example Response:**

```json
{
  "id": "25a5fb0e-274b-4fb5-9719-d1f97ab1a781",
  "userId": "7f19bc25-5a3a-4ef3-83e4-7f8db7b1a60b",
  "courseId": "b9c74c3a-9b6d-4871-a5e0-10a3205b7462",
  "projectId": "36de1538-dc9f-4979-8eac-d29d4d69b60b",
  "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "goalOneGrade": 4,
  "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "goalTwoGrade": 3,
  "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
  "goalThreeGrade": 2,
  "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "activityGrade": 5,
  "timeGrade": 4,
  "presenceGrade": 4,
  "overallGrade": 3,
  "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
  "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
}
```

## Get Self Assessments by User ID

**Endpoint:** `GET /user/:id`

**Path Parameters:**

- `id`: The unique identifier of the user (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "id": "99f42ab2-b68e-4a1a-98ff-53fe8bf72d80",
    "userId": "2bf0ff2d-c0b7-4983-9cb7-b56df16fd6e8",
    "courseId": "cd98198d-5d0a-451b-9e1d-3f39ebadab3b",
    "projectId": "08e7c26e-06a2-4bc7-9e32-7d6ed02fd6b2",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  },
  {
    "id": "6bfa8d57-38fc-4d29-b079-7b03743d4578",
    "userId": "11db89cb-f1cf-484a-bf3e-17d3c0d6f80f",
    "courseId": "98b67568-0d94-4b11-ba26-4b7a53907d42",
    "projectId": "db0b6f8c-4b17-4f69-a030-2e0ee162667b",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  }
]
```

## Get Self Assessments by Course ID

**Endpoint:** `GET /course/:id`

**Path Parameters:**

- `id`: The unique identifier of the course (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "id": "dc291c6f-02d9-4b12-b888-9b84fbfd41a0",
    "userId": "9b5d4849-6bb4-45a3-a9cd-674a6574fd6c",
    "courseId": "431a40a4-8ef6-4cf0-9eae-b216bce3de75",
    "projectId": "a5de0183-bfb5-4433-86f0-5cc476e6a18f",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  },
  {
    "id": "dc291c6f-02d9-4b12-b888-9b84fbfd41a0",
    "userId": "9b5d4849-6bb4-45a3-a9cd-674a6574fd6c",
    "courseId": "431a40a4-8ef6-4cf0-9eae-b216bce3de75",
    "projectId": "a5de0183-bfb5-4433-86f0-5cc476e6a18f",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  }
]
```

## Get Grades Average of Self Assessments by Course ID

**Endpoint:** `GET /course/:id/grades-average`

**Path Parameters:**

- `id`: The unique identifier of the course (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "selfAssessmentId": "9dc17e35-5068-447a-bd2f-7b147250e836",
    "assesserId": "e2f36e1a-3b2c-4042-97c2-98e3d3a9d6e3",
    "assessedId": "44c31e7d-2de7-40a3-b03c-f9fb3a28dc29",
    "courseId": "7ab16827-ec3e-49e0-8f3d-01f8c750e44c",
    "projectId": "431a40a4-8ef6-4cf0-9eae-b216bce3de75",
    "gradesAverage": "3.75",
    "assesserStudentName": "john doe",
    "assessedStudentName": "jane doe"
  },
  {
    "selfAssessmentId": "98b67568-0d94-4b11-ba26-4b7a53907d42",
    "assesserId": "11db89cb-f1cf-484a-bf3e-17d3c0d6f80f",
    "assessedId": "6bfa8d57-38fc-4d29-b079-7b03743d4578",
    "courseId": "db0b6f8c-4b17-4f69-a030-2e0ee162667b",
    "projectId": "08e7c26e-06a2-4bc7-9e32-7d6ed02fd6b2",
    "gradesAverage": "2.50",
    "assesserStudentName": "alice smith",
    "assessedStudentName": "bob brown"
  }
]
```

## Get Self Assessments by Project ID

**Endpoint:** `GET /project/:id`

**Path Parameters:**

- `id`: The unique identifier of the project (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
- 400 Bad Request
- 200 OK

**Example Response:**

```json
[
  {
    "id": "dc291c6f-02d9-4b12-b888-9b84fbfd41a0",
    "userId": "9b5d4849-6bb4-45a3-a9cd-674a6574fd6c",
    "courseId": "431a40a4-8ef6-4cf0-9eae-b216bce3de75",
    "projectId": "a5de0183-bfb5-4433-86f0-5cc476e6a18f",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  },
  {
    "id": "dc291c6f-02d9-4b12-b888-9b84fbfd41a0",
    "userId": "9b5d4849-6bb4-45a3-a9cd-674a6574fd6c",
    "courseId": "431a40a4-8ef6-4cf0-9eae-b216bce3de75",
    "projectId": "a5de0183-bfb5-4433-86f0-5cc476e6a18f",
    "aboutText": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "mainTaskText": "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "outcomeText": "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "goalsText": "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "goalOneGrade": 4,
    "elaborateOneText": "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "goalTwoGrade": 3,
    "elaborateTwoText": "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio.",
    "goalThreeGrade": 2,
    "elaborateThreeText": "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
    "activityGrade": 5,
    "timeGrade": 4,
    "presenceGrade": 4,
    "overallGrade": 3,
    "overallText": "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.",
    "freeWord": "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae."
  }
]
```

## Create new Self Assessment

**Endpoint:** `POST /`

**Body:**

```typescript
{
  userId: z.string(),
  courseId: z.string(),
  projectId: z.string(),
  aboutText: z.string(),
  mainTaskText: z.string(),
  outcomeText: z.string(),
  goalsText: z.string(),
  goalOneGrade: z.number(),
  elaborateOneText: z.string(),
  goalTwoGrade: z.number(),
  elaborateTwoText: z.string(),
  goalThreeGrade: z.number(),
  elaborateThreeText: z.string(),
  activityGrade: z.number(),
  timeGrade: z.number(),
  presenceGrade: z.number(),
  overallGrade: z.number(),
  overallText: z.string(),
  freeWord: z.string().nullish(),
}
```

**Response:**

- 500 Internal Server Error
- 400 Bad Request
- 201 Created
