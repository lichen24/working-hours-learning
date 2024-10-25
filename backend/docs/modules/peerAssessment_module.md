# Peer assessment module

NOTE!
!Doesn't work in current version. Needs to be re done after database update!

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

Assesser should be changed into assessor everywhere at some point in time.

`/api/v1/peer-assessments`

## List all peer assessments

**Endpoint:** `GET /`

**Description:** Fetches all peer assessments

**Permissions:** Teacher and SuperAdmin

**Body response:**

```typescript
const body: PeerAssessment[]

interface PeerAssessment {
  id: string
  assesserId: string
  assessedId: string
  courseId: string
  projectId: string
  activeGrade: number
  attendanceGrade: number
  performanceGrade: number
  technicalGrade: number
  softSkillsGrade: number
  describeGrade: number
  positiveText: string
  negativeText: string
  workAgainGrade: number
  freeWord: string
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Peer assessments not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get peer assessment by assessment ID

**Endpoint:** `GET /:assessmentId`

**Path parameters:**

- `:assessmentId` - Unique identifier for peer assessments

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches a single assessment by using peer assessment ID

**Body response:**

```typescript
interface PeerAssessment {
  id: string
  assesserId: string
  assessedId: string
  courseId: string
  projectId: string
  activeGrade: number
  attendanceGrade: number
  performanceGrade: number
  technicalGrade: number
  softSkillsGrade: number
  describeGrade: number
  positiveText: string
  negativeText: string
  workAgainGrade: number
  freeWord: string
}
```

**Zod schema:**

```typescript
const getPeerAssessmentByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Peer assessment with this ID not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## List of peer assessments by assessor ID

**Endpoint:** `GET /assesser/:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all peer assessments made by this specific assessor ID

**Body response:**

```typescript
const body: PeerAssessment[]

interface PeerAssessment {
  id: string
  assesserId: string
  assessedId: string
  courseId: string
  projectId: string
  activeGrade: number
  attendanceGrade: number
  performanceGrade: number
  technicalGrade: number
  softSkillsGrade: number
  describeGrade: number
  positiveText: string
  negativeText: string
  workAgainGrade: number
  freeWord: string
}
```

**Zod schema:**

```typescript
const getPeerAssessmentByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Peer assessments not found with this assessor ID
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## List of peer assessments by assessee ID

**Endpoint:** `GET /assessed/:userId`

**Path parameters:**

- `:userId` : Unique identifier for a user

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all peer assessments made for this assessee ID

**Body response:**

```typescript
const body: PeerAssessment[]

interface PeerAssessment {
  id: string
  assesserId: string
  assessedId: string
  courseId: string
  projectId: string
  activeGrade: number
  attendanceGrade: number
  performanceGrade: number
  technicalGrade: number
  softSkillsGrade: number
  describeGrade: number
  positiveText: string
  negativeText: string
  workAgainGrade: number
  freeWord: string
}
```

**Zod schema:**

```typescript
const getPeerAssessmentByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Peer assessments not found with this assessee's ID
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get the average peer assessment grades for a specific course

**Endpoint:** `GET /course/:courseId/grades-average`

**Path parameters:**

- `:courseId/`: Unique identifier for a course

**Permissions:** Teacher and SuperAdmin

**Description:** Fetches all peer assessments made on a specific course

**Body response:**

```typescript
const body: GradesAverage[]

interface GradesAverage {
  peerAssessmentId: string
  assesserId: string
  assessedId: string
  courseId: string
  projectId: string
  gradesAverage: string
  assessedStudentName: string
}
```

**Zod schema:**

```typescript
const getPeerAssessmentByCourseIdValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Peer assessments for this course not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new peer assessment

**Endpoint:** `POST /:projectId/:assessedId`

**Path parameters:**

- `:projectId`: Unique identifier for a project
- `:assessedId`: Unique identifier for a use

**Description:**

**Body:**

```typescript
interface PeerAssessment {
  positiveText: string
  negativeText: string
  freeWord: string // optional
  activeGrade: number
  attendanceGrade: number
  performanceGrade: number
  technicalGrade: number
  softSkillsGrade: number
  describeGrade: number
  workAgainGrade: number
}
```

**Zod schema:**

```typescript
const createPeerAssessmentValidator = z.object({
  body: z.object({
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
  }),
  params: z.object({
    projectId: z.string(),
    assessedId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Peer assessments not found with this assessee's ID
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - You cannot assess yourself
  - You have already assessed this person
- 201 Created
