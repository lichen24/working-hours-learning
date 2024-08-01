# Competence track module

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

`/api/v1/competence-tracks`

## List all competence tracks

**Endpoint:** `GET /`

**Description:** Fetches all existing competence tracks

**Body response:**

```typescript
const body: CompetenceTrack[]

interface CompetenceTrack {
  id: string
  name: string
}
```

**Zod schema:**

```typescript
const getCompetenceTrackValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No competence tracks found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a competence track by ID

**Endpoint:** `GET /:competenceTrackId`

**Path Parameters:**

- `competenceTrackId`: Unique identifier for a competence track

**Description:** Fetches a single competence track by ID

**Body response:**

```typescript
interface CompetenceTrack {
  id: string
  name: string
}
```

**Zod schema:**

```typescript
const getCompetenceTrackValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Competence track with that ID not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new competence track

**Endpoint:** `POST /`

**Permissions:** Admin and up

**Description:** Creates a new competence track

**Body:**

```typescript
interface CompetenceTrack {
  name: string
}
```

**Zod schema:**

```typescript
const createCompetenceTrackValidator = z.object({
  body: z.object({
    name: z.string().min(1),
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
  - Competence track with that name already exists
- 201 Created

## Update an existing competence track

**Endpoint:** `PUT /:competenceTrackId`

**Permissions:** Teacher and up

**Path Parameters:**

- `competenceTrackId`: Unique identifier for a competence track

**Description:** Updates an existing competence track by it's ID

**Body response:**

```typescript
interface CompetenceTrack {
  name: string
}
```

**Zod schema:**

```typescript
const createCompetenceTrackValidator = z.object({
  body: z.object({
    name: z.string().min(1),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Competence track with that ID does not exist
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK
