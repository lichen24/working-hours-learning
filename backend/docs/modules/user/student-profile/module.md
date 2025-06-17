# Student Profile Module

`/api/v1/user/student-profile`

## Fetch a student's profile by ID

### Endpoint

`GET` `/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Teacher and up

### Validator

- [getStudentProfileByUserIdValidator](validators.md#getStudentProfileByUserIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 404 **Not Found**
  - Student profile not found
- 500 **Internal Server Error**

#### Response Body:

`StudentProfile`

```ts
interface StudentProfile {
  enrollmentYear: number
  studyTrackId: string | null
  competenceTrackId: string | null
  studentId: string
  id: string
  graduationDate: Date | null
}
```

## Update a student's profile by ID

### Endpoint

`PUT` `/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [updateStudentProfileValidator](validators.md#updateStudentProfileValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 403 **Forbidden**
  - Insufficient permissions
- 404 **Not Found**
  - Student profile not found
- 500 **Internal Server Error**

#### Response Body:

`StudentProfile`

```ts
interface StudentProfile {
  enrollmentYear: number
  studyTrackId: string | null
  competenceTrackId: string | null
  studentId: string
  id: string
  graduationDate: Date | null
}
```
