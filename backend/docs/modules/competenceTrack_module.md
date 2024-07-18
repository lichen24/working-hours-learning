# Competence track module

`/api/v1/competence-tracks`

## List all competence tracks

**Endpoint:** `GET /`

**Description:** Fetches all existing competence tracks

**Body response:**

```typescript
interface competenceTrack {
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
- 200 OK

## Get a competence track by ID

**Endpoint:** `GET /:id`

**Description:** Fetches all existing competence tracks

**Body response:**

```typescript
interface competenceTrack {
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
- 200 OK
