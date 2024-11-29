# User module

`/api/v1/user`

## Get a user by user ID

**Endpoint:** `GET /:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Description:** Fetches a user based on user ID given

**Body response:**

```typescript
interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  discord: string
  linkedIn: string
  isIntern: boolean
  bio: string
  profileImage: string
  isAvailable: boolean
  privilege: Privilege
  lastLogin: Date
  roles: Role[{ name: string; isInterested: boolean }]
  skills: Skill[{ name: string; wantToLearn: boolean }]
  studentProfile: StudentProfile{}
}
```

```typescript
interface StudentProfile {
  hasGraduated: boolean
  enrollmentYear: number
  studyTrackId: string
  competenceTrackId: string
}
enum Privilege {
  ADMIN = "ADMIN",
  STUDENT = "STUDENT",
  SOME = "SOME",
  QA = "QA",
  PM = "PM",
  TEACHER = "TEACHER",
  SUPERADMIN = "SUPERADMIN", // Still needs proper implementation
}
```

**Zod schema:**

```typescript
const getUserByIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - User not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a count of IsAvaible or IsIntern

**Endpoint:** `GET /:countOf`

**Path parameters:**

- `:countOf`: Identifier of the requested value

**Description:** Fetches a count of request value

**Body response:**

```typescript
interface User {
  countOf: Integer
}
```

**Zod schema:**

```typescript
const getUserByIdValidator = z.object({
  params: z.object({
    countOf: z.enum(["AVAILABLE" | "INTERN"]),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Invalid enum value
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a user's profile image

**Endpoint:** `GET /image/:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Description:** Fetches user profile image based on user ID

**Body response:**

Responds with the image

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - User not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a user

**Endpoint:** `POST /`

**Description:** Creates/Registers a new user

**Body:**

```typescript
interface User {
  firstName: string
  lastName: string
  email: string
  password: string
  enrollmentYear: number
  studyTrackId: string
  competenceTrackId: string
}
```

**Zod schema:**

```typescript
const firstName = z.string().min(1).max(50)
const lastName = z.string().min(1).max(50)
const email = z
  .string()
  .email()
  .refine(
    (email) =>
      email.endsWith("@edu.turkuamk.fi") || email.endsWith("@turkuamk.fi")
  )
const enrollmentYearValidator = z
  .number()
  // for e.g year must be 2023 - 8 so 2015
  .refine((year) => year >= new Date().getUTCFullYear() - 8)
  // You cannot set an enrollment year in the future
  .refine((year) => year <= new Date().getUTCFullYear())

const password = z
  .string()
  .max(40, { message: "Password must be 40 characters or fewer." })
  .min(8, { message: "Password must be at least 8 characters long." })
  .refine((val) => /[A-Z]/.test(val), {
    message: "Password must contain at least one uppercase letter.",
  })
  .refine((val) => /[a-z]/.test(val), {
    message: "Password must contain at least one lowercase letter.",
  })
  .refine((val) => /\d/.test(val), {
    message: "Password must contain at least one digit.",
  })
  .refine((val) => /[\W_]/.test(val), {
    message: "Password must contain at least one special character.",
  })

const createUserValidator = z.object({
  body: z.object({
    firstName,
    lastName,
    email,
    password,
    enrollmentYear: enrollmentYearValidator,
    studyTrackId: z.string(),
    competenceTrackId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 409 Conflict
  - User already exists
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - Password is too common
- 201 Created

## Update user

**Endpoint:** `PUT /update`

**Description:** Update user information

**Body:**

```typescript
interface User {
  firstName: string
  lastName: string
  email: string
  bio: string
  password: string
  enrollmentYear: number
  linkedInLink: string
  isAvailable: boolean
}
```

**Zod schema:**

```typescript
const updateUserValidator = z.object({
  body: z.object({
    firstName: firstName.optional(),
    lastName: lastName.optional(),
    email: email.optional(),
    password: password.optional(),
    bio: z.string().max(500).optional(),
    discordUsername: z.string().optional(),
    linkedInLink: z.string().optional(),
    isAvailable: z.boolean().optional(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - Password is too common
- 200 OK

## Confirm user email // Currently not functional

**Endpoint:** `PUT /confirm-email`

**Description:** Sends a link to email that user has input

**Body:**

```typescript
interface Body {
  token: string
  userId: string
}
```

**Zod schema:**

```typescript
const confirmUserEmailValidator = z.object({
  query: z.object({
    token: z.string(),
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - Request validation failed
- 200 OK

## Delete a user

**Endpoint:** `DELETE /delete/:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Permissions:** Teacher and SuperAdmin

**Description:** Deletes an existing user

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 201 Created or 200 OK

### Submodule: Student profile

`/api/v1/user/student-profile`

### Get a student profile by user ID

**Endpoint:** `GET /:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Description:** Fetches a student profile based on the user ID given

**Body response:**

```typescript
interface StudentProfile {
  id: string
  hasGraduated: boolean
  enrollmentYear: number
  studyTrackId: string
  competenceTrackId: string
}
```

**Zod schema:**

```typescript
const getStudentProfileByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Student profile not found
- 401 Unauthorized
  - Not logged in
- 200 OK

### Edit student profile

**Endpoint:** `PUT /:userId`

**Path parameters:**

- `:userId`: Unique identifier for a user

**Permissions:** Teacher and SuperAdmin and Student

**Description:** Update student profile

**Body:**

```typescript
interface Body {
  hasGraduated: boolean // currently missing
  enrollmentYear: number // optional
  studyTrackId: string // optional
  competenceTrackId: string // optional
  shortTrackName: string // optional
}
```

**Zod schema:**

```typescript
const updateStudentProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().optional(),
    competenceTrackId: z.string().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator,
    shortTrackName: z.string().optional(),
  }),
  params: z.object({
    userId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Student profile not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK
