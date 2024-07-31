# Authentication module

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

`/api/v1/auth`

## Verify user authentication

**Endpoint:** `GET /heartbeat`

**Description:** Check if the user is authenticated

**Body response:**

```typescript
interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  profileImage: Url
  isIntern: Boolean
  privilege: Permission
  lastLogin: Date
  studentProfile: {
    hasGraduated: Boolean
    enrollmentYear: number
    studyTrack: string
    competenceTrack: string
  }
}
```

```typescript
enum Privilege {
  ADMIN = "ADMIN"
  STUDENT = "STUDENT"
  SOME = "SOME"
  QA = "QA"
  PM = "PM"
  TEACHER = "TEACHER"  // Will be added
  SUPERADMIN = "SUPERADMIN"
  }

```

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - User not found
- 200 OK

## Login

**Endpoint:** `GET /login`

**Description:** User login and creates auth token cookie

**Body response:** Auth token cookie

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Invalid credentials
- 401 Unauthorized
  - Email not confirmed
  - Invalid credentials
- 400 Bad Request
  - Email and password are required
- 200 OK

## Logout

**Endpoint:** `GET /logout`

**Description:** Clears auth token cookie

**Response:**

- 500 Internal Server Error
- 200 OK
