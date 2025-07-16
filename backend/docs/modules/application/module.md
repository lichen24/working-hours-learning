# Application Module

`/api/v1/application`

## Fetch all applications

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
  - No applications found
- 500 **Internal Server Error**

#### Response Body:

`Application[]`

```ts
interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}
```

- status: [ApplicationStatus](enums.md#ApplicationStatus)
- applicant: [ApplicantOnApplication](subtypes.md#ApplicantOnApplication)
- project: [ProjectOnApplication](subtypes.md#ProjectOnApplication)
- role: [RoleOnApplication](subtypes.md#RoleOnApplication)

## Fetch all open applications

### Endpoint

`GET` `/open`

### Permissions

- Admin and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Application[]`

```ts
interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}
```

- status: [ApplicationStatus](enums.md#ApplicationStatus)
- applicant: [ApplicantOnApplication](subtypes.md#ApplicantOnApplication)
- project: [ProjectOnApplication](subtypes.md#ProjectOnApplication)
- role: [RoleOnApplication](subtypes.md#RoleOnApplication)

## Fetch count of open applications

### Endpoint

`GET` `/open/count`

### Permissions

- Admin and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 500 **Internal Server Error**

#### Response Body:

```ts
{
  count: number
}
```

## Fetch all applications by user ID

### Endpoint

`GET` `/user/:userId`

### Path Parameters:

- `:userId` - the UUID of a user

### Query Parameters

**Optional:**

- status: [ApplicationStatus](enums.md#ApplicationStatus)

### Permissions

- SM and up

### Validator

- [getApplicationsByUserIdValidator](validators.md#getApplicationsByUserIdValidator)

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
- 404 **Not Found**
  - No applications found for user
- 500 **Internal Server Error**

#### Response Body:

`Application[]`

```ts
interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}
```

- status: [ApplicationStatus](enums.md#ApplicationStatus)
- applicant: [ApplicantOnApplication](subtypes.md#ApplicantOnApplication)
- project: [ProjectOnApplication](subtypes.md#ProjectOnApplication)
- role: [RoleOnApplication](subtypes.md#RoleOnApplication)

## Fetch an application by ID

### Endpoint

`GET` `/:applicationId`

### Path Parameters

- `:applicationId` - the UUID of an application

### Permissions

- SM and up

### Validator

- [getApplicationValidator](validators.md#getApplicationValidator)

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
- 404 **Not Found**
  - Application not found
- 500 **Internal Server Error**

#### Response Body:

`Application`

```ts
interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}
```

- status: [ApplicationStatus](enums.md#ApplicationStatus)
- applicant: [ApplicantOnApplication](subtypes.md#ApplicantOnApplication)
- project: [ProjectOnApplication](subtypes.md#ProjectOnApplication)
- role: [RoleOnApplication](subtypes.md#RoleOnApplication)

## Fetch applications by project ID

### Endpoint

`GET` `/project/:projectId`

### Path Parameters

- `:projectId` - the UUID of a project

### Permissions

- SM and up

### Validator

- [getApplicationsByProjectIdValidator](validators.md#getApplicationsByProjectIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No applications found
- 500 **Internal Server Error**

#### Response Body:

`Application[]`

```ts
interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}
```

- status: [ApplicationStatus](enums.md#ApplicationStatus)
- applicant: [ApplicantOnApplication](subtypes.md#ApplicantOnApplication)
- project: [ProjectOnApplication](subtypes.md#ProjectOnApplication)
- role: [RoleOnApplication](subtypes.md#RoleOnApplication)

FIXME: the below is broken at the time of writing this, and needs to be refactored once the branch that fixes this has been merged.

## Fetch open positions by ID

### Endpoint

`GET` `/open-positions/:openPositionId`

### Path Parameters

- `:openPositionId` - FIXME: again, will be added later

### Permissions

- SM and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No open positions found
- 500 **Internal Server Error**

#### Response Body:

`Application[]`

```ts
interface Application {
  status: ApplicationStatus
  body: string
  priority: number
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}
```

- status: [ApplicationStatus](enums.md#ApplicationStatus)
- applicant: [ApplicantOnApplication](subtypes.md#ApplicantOnApplication)
- project: [ProjectOnApplication](subtypes.md#ProjectOnApplication)
- role: [RoleOnApplication](subtypes.md#RoleOnApplication)

FIXME: this is broken at the time of writing this, and needs to be refactored once the branch that fixes this has been merged.

## Fetch open position count of a project

### Endpoint

`GET` `/open-positions/count/:projectId`

### Permissions

- Admin and up

### Validator

- [getCountOfOpenPositionsOnProjectValidator](validators.md#getCountOfOpenPositionsOnProjectValidator)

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

## Create a new application

### Endpoint

`POST` `/`

### Permissions

- Authenticated user

### Validator

- [createApplicationValidator](validators.md#createApplicationValidator)

### Response

#### Possible Status Codes:

- 201 **No Content**
- 400 **Bad Request**
  - Request validation failed
  - You already have an application with that priority
  - You have already applied for that position
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No open positions found
- 500 **Internal Server Error**

## Update an application by ID

### Endpoint

`PUT` `/:applicationId`

### Permissions

- Authenticated user

### Validator

- [updateApplicationValidator](validators.md#updateApplicationValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Application not found
- 500 **Internal Server Error**

## Delete an application by ID

### Endpoint

`DELETE` `/:applicationId`

### Permissions

- Creator of the application

### Validator

- [deleteApplicationValidator](validators.md#deleteApplicationValidator)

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
- 404 **Not Found**
  - Application not found
- 500 **Internal Server Error**
