# Study Track module

`/api/v1/study-tracks`

## List all study tracks

**Endpoint:** `GET /`

**Description:** Fetches a list of all study tracks

**Body response:**

```typescript
const body: StudyTrack[]

interface StudyTrack {
  id: string
  name: string
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Study tracks not found
- 401 Unauthorized
  - Not logged in
- 201 Created

## Create a new study track

**Endpoint:** `POST /`

**Permissions:** Teacher and SuperAdmin

**Description:** Creates a new study track

**Body:**

```typescript
interface Body {
  name: string
}
```

**Zod schema:**

```typescript
const createStudyTrackValidator = z.object({
  body: z.object({
    name: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 400 Bad Request
  - Study track already exists
- 201 Created
