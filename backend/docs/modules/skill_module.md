# Skill module

`/api/v1/skills`

## Get all skills

**Endpoint:** `GET /`

**Description:** Fetches all existing skills

**Body response:**

```typescript
const body: Skills[]

interface Skills {
  id: string
  name: string
}
```

**Zod schema:**

```typescript
const getSkillByIdValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Skills not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new skill

**Endpoint:** `POST /`

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Creates a new skill

**Body:**

```typescript
interface Body {
  name: string
}
```

**Zod schema:**

```typescript
const createSkillValidator = z.object({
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
  - Skill with that name already exists
- 201 Created

## Remove a skil

**Endpoint:** `DELETE /:skillId`

**Path parameters:**

- `:skillId`: Unique identifier for a skill

**Permissions:** Admin, Teacher and SuperAdmin

**Description:** Deletes an existing skill based on its ID

**Zod schema:**

```typescript
const getSkillByIdValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Skill not found
- 403 Forbidden
  - Invalid token
- 401 Unauthorized
  - Not logged in
- 200 OK
