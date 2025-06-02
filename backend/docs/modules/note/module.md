# Note Module

`/api/v1/note`

## Fetch all notes

### Endpoint

`GET` `/`

### Permissions

- Admin and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No notes found
- 500 **Internal Server Error**

#### Response Body:

`Note[]`

```ts
interface Note {
  id: string
  createdAt: Date
  updatedAt: Date
  userTarget: string
  userWriter: string
  note: string
  accountId: string | null
}
```

## Fetch notes for a specific user by ID

### Endpoint

`GET` `/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Admin and up

### Validator

- [getNotesByUserValidator](validators.md#getNotesByUserValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record _(findUniqueOrThrow)_
- 500 **Internal Server Error**

#### Response Body:

`Note[]`

```ts
interface Note {
  id: string
  createdAt: Date
  updatedAt: Date
  userTarget: string
  userWriter: string
  note: string
  accountId: string | null
}
```

## Create a new note

### Endpoint

`POST` `/`

### Permissions

- Admin and up

### Validator

- [createNoteValidator](validators.md#createNoteValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Update a note by ID

### Endpoint

`PUT` `/:noteId`

### Path Parameters

- `:noteId` - the UUID of a note

### Permissions

- Admin or up

### Validator

- [updateNoteValidator](validators.md#updateNoteValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record _(findUniqueOrThrow)_
- 500 **Internal Server Error**

## Delete a note by ID

### Endpoint

`PUT` `/:noteId`

### Path Parameters

- `:noteId` - the UUID of a note

### Permissions

- Admin or up

### Validator

- [deleteNoteValidator](validators.md#deleteNoteValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record _(findUniqueOrThrow)_
- 500 **Internal Server Error**
