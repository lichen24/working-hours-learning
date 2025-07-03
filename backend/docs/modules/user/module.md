# User Module

`/api/v1/user`

## Fetch a user by ID

### Endpoint

`GET` `/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Query Parameters

**Optional:**

- FULL (default)
- SIMPLE

### Permissions

- Authenticated user

### Validator

- [getUserValidator](validators.md#getUserValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 404 **Not Found**
  - User not found
- 500 **Internal Server Error**

#### Response Body:

Query: **FULL**

`User`

```ts
interface User {
  id: string
  firstName: string
  lastName: string
  username: string
  discord: string | null
  linkedIn: string | null
  isIntern: boolean
  bio: string | null
  profileImage: string
  isAvailable: boolean
  privilege: Privilege
  lastLogin: Date
  roles: RoleOnUser[]
  skills: SkillOnUser[]
  studentProfile: StudentProfileOnUser | null
}
```

- privilege: [Privilege](enums.md#Privilege)
- roles: [RoleOnUser](subtypes.md#RoleOnUser)
- skills: [SkillOnUser](subtypes.md#SkillOnUser)
- studentProfile: [StudentProfileOnUser](subtypes.md#StudentProfileOnUser)

**OR**

Query: **SIMPLE**

`UserSimple`

```ts
interface UserSimple {
  id?: string
  firstName?: string
  lastName?: string
  username: string
  profileImage: string
  isIntern: boolean
  privilege: Privilege
  lastLogin: Date
  studentProfile?: StudentProfileOnUserSimple | null
}
```

- studentProfile: [StudentProfileOnUserSimple](subtypes.md#StudentProfileOnUserSimple)

## Fetch a user's profile image by ID

### Endpoint

`GET` `/image/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [getUserImageValidator](validators.md#getUserImageValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - User not found
- 500 **Internal Server Error**

#### Response Body:

```ts
string
```

## Fetch count of users available for a project

### Endpoint

`GET` `/count/availableCount`

### Query Parameters

**Required:**

- AVAILABLE
- INTERN

_Use at least one of the above._

### Permissions

- Admin and up

### Validator

- [getCounts](validators.md#getCounts)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 403 **Forbidden**
  - Insufficient permissions
- 500 **Internal Server Error**

#### Response Body:

```ts
{
  available: number
  unavailable: number
}
```

## Fetch users by activity status

### Endpoint

`GET` `/admin/:studentActivityStatus`

### Path Parameters

- `:studentActivityStatus` - [StudentActivityStatus](enums.md#StudentActivityStatus)

### Permissions

- Admin and up

### Validator

- [getUsersAdminValidator](validators.md#getUsersAdminValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`User[]`

```ts
interface User {
  id: string
  firstName: string
  lastName: string
  username: string
  discord: string | null
  linkedIn: string | null
  isIntern: boolean
  bio: string | null
  profileImage: string
  isAvailable: boolean
  privilege: Privilege
  lastLogin: Date
  roles: RoleOnUser[]
  skills: SkillOnUser[]
  studentProfile: StudentProfileOnUser | null
}
```

- privilege: [Privilege](enums.md#Privilege)
- roles: [RoleOnUser](subtypes.md#RoleOnUser)
- skills: [SkillOnUser](subtypes.md#SkillOnUser)
- studentProfile: [StudentProfileOnUser](subtypes.md#StudentProfileOnUser)

## Create a new user

### Endpoint

`POST` `/`

### Validator

- [createUserValidator](validators.md#createUserValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
  - Password is too common
- 409 **Conflict**
  - Username already in use
- 500 **Internal Server Error**

## Send password reset request email

### Endpoint

`POST` `/request-password-reset`

### Validator

- [requestPasswordResetValidator](validators.md#requestPasswordResetValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 500 **Internal Server Error**
  - An error occurred while requesting password reset

## Reset password

### Endpoint

`POST` `/reset-password`

### Validator

- [resetPasswordValidator](validators.md#resetPasswordValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
  - Password is too common
  - New password cannot be the same as the old one
- 500 **Internal Server Error**

## Update a user by ID

### Endpoint

`PUT` `/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [updateUserValidator](validators.md#updateUserValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
  - Password is too common
  - New password cannot be the same as the old one
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 403 **Forbidden**
  - Insufficient permissions
- 404 **Not Found**
  - No such record _(findUniqueOrThrow)_
- 500 **Internal Server Error**

## Confirm a user's email

### Endpoint

`PUT` `/confirm-email`

### Query Parameters

**Required:**

```ts
token: string
userId: string
```

### Validator

- [confirmUserEmailValidator](validators.md#confirmUserEmailValidator)

### Response

#### Possible Status Codes:

- 302 **Found** (_User is redirected to home page_)
- 400 **Bad Request**
  - Request validation failed
- 500 **Internal Server Error**

## Delete a user by ID

### Endpoint

`DELETE` `/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Teacher and up

### Validator

- [getUserByIdValidator](validators.md#getUserByIdValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 403 **Forbidden**
  - Insufficient permissions
- 500 **Internal Server Error**
