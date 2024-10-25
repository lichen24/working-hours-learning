# Self assessment module

`/api/v1/self-assessments`

NOTE!
!Doesn't work in current version. Needs to be re done after database update!

## List all self assessments

**Endpoint:** `GET /`

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all self assessments as a list

**Body response:**

```typescript
const body: SelfAssessment[]

interface SelfAssessment {
  id: string
  userId: string
  courseId: string
  projectId: string
  aboutText: string
  mainTaskText: string
  outcomeText: string
  goalsText: string
  goalOneGrade: number
  elaborateOneText: string
  goalTwoGrade: number
  elaborateTwoText: string
  goalThreeGrade: number
  elaborateThreeText: string
  activityGrade: number
  timeGrade: number
  presenceGrade: number
  overallGrade: number
  overallText: string
  freeWord: string
}
```

**Zod schema:**

```typescript
const getSelfAssessmentValidator = z.object({
  params: z.object({
    selfAssessmentId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Self assessments not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a single self assessment by self assessment ID

**Endpoint:** `GET /:selfAssessmentId`

**Path parameters:**

- `:selfAssessmentId`: Unique identifier for self assessment

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches a single self assessment using selfAssessmentId

**Body response:**

```typescript
interface SelfAssessment {
  id: string
  userId: string
  courseId: string
  projectId: string
  aboutText: string
  mainTaskText: string
  outcomeText: string
  goalsText: string
  goalOneGrade: number
  elaborateOneText: string
  goalTwoGrade: number
  elaborateTwoText: string
  goalThreeGrade: number
  elaborateThreeText: string
  activityGrade: number
  timeGrade: number
  presenceGrade: number
  overallGrade: number
  overallText: string
  freeWord: string
}
```

**Zod schema:**

```typescript
const getSelfAssessmentValidator = z.object({
  params: z.object({
    selfAssessmentId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Self assessment not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get all self assessments for a single user

**Endpoint:** `GET /user/:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all self assessments made by a single user

**Body response:**

```typescript
const body: SelfAssessment[]

interface SelfAssessment {
  id: string
  userId: string
  courseId: string
  projectId: string
  aboutText: string
  mainTaskText: string
  outcomeText: string
  goalsText: string
  goalOneGrade: number
  elaborateOneText: string
  goalTwoGrade: number
  elaborateTwoText: string
  goalThreeGrade: number
  elaborateThreeText: string
  activityGrade: number
  timeGrade: number
  presenceGrade: number
  overallGrade: number
  overallText: string
  freeWord: string
}
```

**Zod schema:**

```typescript
const getSelfAssessmentByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Self assessments not found for this user
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get all self assessments for a course

**Endpoint:** `GET /course/:courseId`

**Path parameters:**

- `:courseId`: Unique identifier for a course

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all self assessments made on a single course

**Body response:**

```typescript
const body: SelfAssessment[]

interface SelfAssessment {
  id: string
  userId: string
  courseId: string
  projectId: string
  aboutText: string
  mainTaskText: string
  outcomeText: string
  goalsText: string
  goalOneGrade: number
  elaborateOneText: string
  goalTwoGrade: number
  elaborateTwoText: string
  goalThreeGrade: number
  elaborateThreeText: string
  activityGrade: number
  timeGrade: number
  presenceGrade: number
  overallGrade: number
  overallText: string
  freeWord: string
}
```

**Zod schema:**

```typescript
const getSelfAssessmentByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Self assessments not found for this course
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get all self assessments for a project

**Endpoint:** `GET /project/:projectId`

**Path parameters:**

- `:projectId`: Unique identifier for a project

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all self assessments made for a specific project

**Body response:**

```typescript
const body: SelfAssessment[]

interface SelfAssessment {
  id: string
  userId: string
  courseId: string
  projectId: string
  aboutText: string
  mainTaskText: string
  outcomeText: string
  goalsText: string
  goalOneGrade: number
  elaborateOneText: string
  goalTwoGrade: number
  elaborateTwoText: string
  goalThreeGrade: number
  elaborateThreeText: string
  activityGrade: number
  timeGrade: number
  presenceGrade: number
  overallGrade: number
  overallText: string
  freeWord: string
}
```

**Zod schema:**

```typescript
const getSelfAssessmentByProjectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Self assessments not found for this project
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 201 Created or 200 OK

## Get average self assessment grade on course

**Endpoint:** `GET /course/:courseId/grades-average`

**Path parameters:**

- `:courseId`: Unique identifier for a course

**Permissions:** Teacher and SuperAdmin

**Description:** Fetch average self assessment grades for each student on the specified course

**Body response:**

```typescript
const body: SelfAssessmentAverageGrades[]

interface SelfAssessmentAverageGrades {
  selfAssessmentId: string
  userId: string
  courseId: string
  projectId: string
  gradesAverage: string
  studentName: string
}
```

**Zod schema:**

```typescript
const getSelfAssessmentByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Self assessments not found for this course
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new self assessment

**Endpoint:** `POST /:projectId`

**Path parameters:**

- `:projectId`: Unique identifier for a project

**Description:** Allows creation of new self assessments for students on projects

**Body:**

```typescript
interface Body {
  aboutText: string
  mainTaskText: string
  outcomeText: string
  goalsText: string
  goalOneGrade: number
  elaborateOneText: string
  goalTwoGrade: number
  elaborateTwoText: string
  goalThreeGrade: number
  elaborateThreeText: string
  activityGrade: number
  timeGrade: number
  presenceGrade: number
  overallGrade: number
  overallText: string
  freeWord: string
}
```

**Zod schema:**

```typescript
const createSelfAssessmentValidator = z.object({
  body: z.object({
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
  }),
  params: z.object({
    projectId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - You are not a member on this project
  - You have already filled self assessment for this project
- 201 Created
