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
  name: string()
  type: z.NativeEmus(SkillType)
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

## Add a skill for user

**Endpoint:** `PUT /:userId/add`

**Path Parameters:**

- `userId`: Unique identigier for a user

**Permissions:** User

**Description:** Add a skill to user or update wantToLearn

**Zod schema:**

```typescript
const updateRoleValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skill: z.string(),
    wantToLearn: z.boolean(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 Ok

## Remove skill from user

**Endpoint:** `PUT /remove-from-user/:userId`

**Path Parameters:**

- `userId`: Unique identifier for a user

**Permissions:** User

**Description:** Remove skill from user

**Zod schema:**

```typescript
const updateRoleValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skill: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No skill on user
- 401 Unauthorized
  - Not logged in
- 200 Ok

## Remove a skill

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
