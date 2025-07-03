# Role Module

`/api/v1/role`

## Fetch all roles

### Endpoint

`GET` `/`

### Permissions

- Authenticated user

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Role[]`

```ts
interface Role {
  id: string
  name: string
  type: RoleType
}
```

- type: [RoleType](enums.md#RoleType)

## Fetch a role by ID

### Endpoint `GET /:roleId`

### Permissions

- Authenticated user

### Path Parameters

- `roleId` - the UUID of a role

### Validator

- [getRoleValidator](validators.md#getRoleValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record
- 500 **Internal Server Error**

#### Response Body:

`Role`

```ts
interface Role {
  id: string
  name: string
  type: RoleType
}
```

- type: [RoleType](enums.md#RoleType)

## Create a new role

### Endpoint

`POST` `/`

### Permissions

- Admin and up

### Validator

- [createRoleValidator](validators.md#createRoleValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 409 **Conflict**
  - Role name already in use
- 500 **Internal Server Error**

## Update a role by ID

### Endpoint

`PUT` `/:roleId`

### Path Parameters

- `roleId` - the UUID of a role

### Permissions

- Admin and up

### Validator

- [updateRoleValidator](validators.md#updateRoleValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Role not found
- 500 **Internal Server Error**

## Add role to a user by user ID

### Endpoint

`PUT` `/:userId/add`

### Path Parameters

- `userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [addRoleOnUserValidator](validators.md#addRoleOnUserValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
  - Insufficient permissions
- 500 **Internal Server Error**

## Remove a role from a user by user ID

### Endpoint

`DELETE` `/:userId/remove`

### Path Parameters

- `userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [removeRoleOnUserValidator](validators.md#removeRoleOnUserValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Not logged in
  - Insufficient permissions
- 404 **Not Found**
  - No such role found on user
- 500 **Internal Server Error**

## Delete a role by ID

### Endpoint

`DELETE` `/:roleId`

### Path Parameters

- `roleId` - the UUID of a role

### Permissions

- Admin and up

### Validator

- [deleteRoleValidator](validators.md#deleteRoleValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Role not found
- 500 **Internal Server Error**
