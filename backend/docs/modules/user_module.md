# User Module

`/api/v1/user`

## Get user

**Endpoint:** `GET /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Query Parameters:**

- `type (optional)`: "FULL" or "SIMPLE", defaults to "FULL"
  - `SIMPLE`: Gives basic information, like names, email, privilege
  - `FULL`: Gives full profile information, from competence tracks to courses.

**Response:**

- 500 Internal Server Error
- 200 OK

**SIMPLE:**

```typescript
interface SimpleProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  bio: string
  privilege: Privilege
  lastLogin: Date
}
```

**FULL:**

```typescript
interface FullProfile {
  // Basic information
  id: string
  firstName: string
  lastName: string
  email: string

  // Profile
  bio: string | null
  profileImage: string

  // Misc
  privilege: Privilege
  lastLogin: string // ISO date string

  // Roles and skills
  roles: RolesOnUser[]
  skills: SkillsOnUser[]

  // Student profile
  studentProfile: StudentProfile | null
}

interface StudentProfile {
  hasGraduated: boolean
  enrollmentYear: number
  studyTrack: string
  competenceTrack: string
}

interface RoleOnUser {
  id: string
  name: string
  isInterested: boolean
}

interface SkillsOnUser {
  id: string
  name: string
  isInterestedInLearningSkills: boolean
}

enum Privilege {
  ADMIN = "ADMIN",
  STUDENT = "STUDENT",
  SOME = "SOME",
  QA = "QA",
  PM = "PM",
  SUPER_ADMIN = "SUPER_ADMIN",
}
```

```typescript
enum Privilege {
    ADMIN
    STUDENT
    STAFF
}
```

## Create user

**Endpoint:** `POST /`

**Body:**

```typescript
interface UserCreate {
  firstName: string
  lastName: string
  email: string
  password: string
}
```

**Password Requirements:**

- Min length is 8
- Max length is 40
- The password must contain at least one uppercase and one lowercase letter
- The password must contain one digit, and one symbol

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Too common of a password
- 409 Conflict
  - User already exists
- 200 OK

## Update user

Description: This is an endpoint for the user logged in to update their profile.

**Endpoint:** `POST /update`

**Body (zod validator):**

```typescript
// This will be updated in the future.
// But this is the current functionality (5.6.2024)

interface UserUpdate {
    firstName: string
    lastName: string
    email: string
    password: string
    bio: string
}

// Zed Schema
const schema = {   
    firstName: z.string().min(2).max(50),
    lastName: z.string().min(2).max(50),
    email: z.string().email(),
    password: z.string()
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
    bio: z.string().optional(),
}
```

**Body Requirements:**
- firstName:
    Min 2 characthers, max 50 characters
- lastName:
    Min 2 characthers, max 50 characters
- email: 
    - Is an email
- password: 
    - Min length is 8
    - Max length is 40
    - The password must contain at least one uppercase and one lowercase letter
    - The password must contain one digit, and one symbol
- bio
    - Max 500 characters

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Too common of a password
- 200 OK

## Student Profile

The Student Profile is a sub-module of the User Module. It manages the student-specific data and operations.  
The documentation for it is [here](./student_profile_submodule.md)
