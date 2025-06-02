# Skill Module

`/api/v1/skill`

## Fetch all skills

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
- 404 **Not Found**
  - No skills found
- 500 **Internal Server Error**

#### Response Body:

`Skill[]`

```ts
interface Skill {
  type: SkillType
  name: string
  id: string
}
```

- type: [SkillType](enums.md#SkillType)

## Create a new skill

### Endpoint

`POST` `/`

### Permissions

- Admin or up

### Validator

- [createSkillValidator](validators.md#createSkillValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 409 **Conflict**
  - Skill name already in use
- 500 **Internal Server Error**

## Add a skill to a role by skill ID

### Endpoint

`POST` `/:skillId/add`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin or up

### Validator

- [addSkillOnRoleValidator](validators.md#addSkillOnRoleValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Add a skill to a project by skill ID

### Endpoint

`POST` `/:skillId/add-on-project`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin or up

### Validator

- [addSkillOnProjectValidator](validators.md#addSkillOnProjectValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Update a skill by ID

### Endpoint

`PUT` `/:skillId`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin or up

### Validator

- [updateSkillValidator](validators.md#updateSkillValidator)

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

## Add a skill to a user by user ID

### Endpoint

`PUT` `/:userId/add`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [addSkillOnUserValidator](validators.md#addSkillOnUserValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Change the type of a skill by skill ID

### Endpoint

`PUT` `/:skillId/change-type`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin and up

### Validator

- [getSkillByIdValidator](validators.md#getSkillByIdValidator)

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

## Change the type of a skill by skill ID

### Endpoint

`PUT` `/:skillId/change-type`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin and up

### Validator

- [getSkillByIdValidator](validators.md#getSkillByIdValidator)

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

## Remove a skill from a role by skill ID

### Endpoint

`DELETE` `/remove-from-role/:skillId/`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin and up

### Validator

- [removeSkillOnRoleValidator](validators.md#removeSkillOnRoleValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Remove a skill from a project by skill ID

### Endpoint

`DELETE` `/remove-from-project/:skillId`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin and up

### Validator

- [removeSkillOnProjectValidator](validators.md#removeSkillOnProjectValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Remove a skill from a user by user ID

### Endpoint

`DELETE` `/remove-from-user/:userId/`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [removeSkillOnUserValidator](validators.md#removeSkillOnUserValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Skill not found
- 500 **Internal Server Error**

## Delete a skill by ID

### Endpoint

`DELETE` `/:skillId`

### Path Parameters

- `:skillId` - the UUID of a skill

### Permissions

- Admin and up

### Validator

- [removeSkillOnUserValidator](validators.md#removeSkillOnUserValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Skill not found
- 500 **Internal Server Error**
