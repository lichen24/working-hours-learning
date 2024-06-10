# Authentication

`/api/v1/auth`

## Logging In

**Endpoint:** `POST /login`

**Body:**

```typescript
{
  email: string
  password: string
}
```

**Response:**

- 401 Unauthorized
  - Invalid credentials
- 403 Forbidden
  - Email not confirmed
- 404 Not Found
  - Invalid credentials
- 200 OK
  - Sets the `auth-token` cookie that is valid for 2 hours

## Heartbeat

The "heartbeat" can be used to verify the user token, and fetch the userId if necessary.  
If you need to fetch any user data please check out [the user module](../docs/modules/user_module.md) documentation.

**Endpoint:** `GET /`

**Response:**

- 401 Unauthorized
  - Not logged in
  - Invalid token
- 200 OK

```typescript
interface User {
    // Basic information
    id: string,
    firstName: string,
    lastName: string,
    email: string

    // Profile
    profilePicture: string,

    // Misc
    privilege: Privilege
    lastLogin: string // ISO date string

    // Student profile
    studentProfile: StudentProfile | null
}

interface StudentProfile {
    hasGraduated: boolean
    enrollmentYear: number
    studyTrack: string
    competenceTrack: string
}

interface StudentProfile {
    hasGraduated: boolean
    enrollmentYear: number
    studyTrack: string
    competenceTrack: string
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
