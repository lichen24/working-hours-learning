# Personnel module

`/api/v1/personnel`

## Fetch all personnel

**Endpoint:** `GET /`

**Description:** Fetches all existing personnel

**Body response:**

```typescript
const body: Personnel{}

interface Personnel {
    TEACHER[]: User{}
    ADMIN[]: User{}
    QA[]: User{}
    SOME[]: User{}
    PM[]: User{}
    DEVELOPER[]: User{}
    DESIGNER[]: User{}
    MENTOR[]: User{}
}
```

```typescript
interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  discordUsername: string
  linkedinLink: string
}
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 OK
