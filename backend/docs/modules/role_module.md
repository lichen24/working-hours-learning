# Role module

`/api/v1/role`

## Get all roles

**Endpoint:** `GET /`

**Description:** Fetches all existing roles

**Body response:**

```typescript
const body: Roles[]

interface Roles {
  id: string
  name: string
  type: enum
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No roles found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Get a role by ID

**Endpoint:** `GET /:roleId`

**Path Parameters:**

- `roleId`: Unique identigier for a role

**Description:** Fetches a role by ID

**Body response:**

```typescript
interface Role {
  id: string
  name: string
  type: enum
}
```

**Zod schema:**

```typescript
const getRoleValidation = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No role found!
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a role

**Endpoint:** `POST /`

**Permissions:** Admin

**Description:** Creates a new role

**Zod schema:**

```typescript
const createRoleValidation = z.object({
  body: z.object({
    name: z.string(),
    type: z.enum(["PM", "DEVELOPER", "DESIGNER", "MENTOR"]),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 409 CONFLICT
  - Role already exists!
- 403 Forbidden
- 401 Unauthorized
  - Not logged in
- 201 Created

## Update a role

**Endpoint:** `PUT /:roleId`

**Path Parameters:**

- `roleId`: Unique identigier for a role

**Permissions:** Admin

**Description:** Updates a role's details by role ID

**Zod schema:**

```typescript
const updateRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.NativeEnum($Enums.RoleType),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not found
  - No role found!
- 403 Forbidden
- 401 Unauthorized
  - Not logged in
- 200 Ok

## Add role for user

**Endpoint:** `PUT /:userId/add`

**Path Parameters:**

- `userId`: Unique identigier for a user

**Permissions:** User

**Description:** Add a role to user or update isInterested

**Zod schema:**

```typescript
const updateRoleValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
    isInterested: z.boolean(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 200 Ok

## Remove role from user

**Endpoint:** `PUT /:userId/remove`

**Path Parameters:**

- `userId`: Unique identigier for a user

**Permissions:** User

**Description:** remove a role from user

**Zod schema:**

```typescript
const updateRoleValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No role on user
- 401 Unauthorized
  - Not logged in
- 200 Ok

## Delete a role

**Endpoint:** `DELETE /:roleId`

**Path Parameters:**

- `roleId`: Unique identigier for a role

**Permissions:** Admin

**Description:** Deletes a role

**Zod schema:**

```typescript
const getRoleValidation = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not found
  - No role found!
- 401 Unauthorized
  - Not logged in
- 200 Ok
