# Course Module

`/api/v1/course`

## List all courses

### Endpoint

`GET` `/`

### Response

#### Possible Status Codes:

- 200 **OK**
- 404 **Not Found**
  - No courses found
- 500 **Internal Server Error**

#### Response Body:

`Course[]`

```ts
interface Course {
  id: string
  name: string
  isActive: boolean
  isInternship: boolean
  priorityIndex: number
  requiredHours: number
}
```

## Fetch a course by ID

### Endpoint

`GET` `/:courseId`

### Path Parameters

- `courseId` - the UUID of a course

### Validator

- [getCourseValidator](validators.md#getCourseValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Course not found
- 500 **Internal Server Error**

#### Response Body:

`Course`

```ts
interface Course {
  id: string
  name: string
  isActive: boolean
  isInternship: boolean
  priorityIndex: number
  requiredHours: number
}
```

## Fetch all courses by user ID

### Endpoint

`GET` `/user/:userId`

### Path Parameters

- `userId` - the UUID of a user

### Permissions

- Admin and up

### Validator

- [getCourseByUserIdValidator](validators.md#getCourseByUserIdValidator)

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

`Course[]`

```ts
interface Course {
  id: string
  name: string
  isActive: boolean
  isInternship: boolean
  priorityIndex: number
  requiredHours: number
}
```

## Fetch count of users enrolled on a course

### Endpoint

`GET` `/count/users-on-course`

### Permissions

- Admin and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Fetch enrollment percentages for courses

### Endpoint

`GET` `/percentages/users-on-course`

### Permissions

- Admin and up

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Create a new course

### Endpoint

`POST` `/`

### Permissions

- Admin and up

### Validator

- [createCourseValidator](validators.md#createCourseValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
  - Course name already in use
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Add student to course

### Endpoint

`POST` `/add-student/:courseId`

### Path Parameters

- `courseId` - the UUID of a course

### Permissions

- Teacher and up

### Validator

- [addStudentToCourseValidator](validators.md#addStudentToCourseValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - No such record _(findUniqueOrThrow)_
- 409 **Conflict**
  - User is already enrolled in this course
- 500 **Internal Server Error**

## Update a course by ID

### Endpoint

`PUT` `/:courseId`

### Path Parameters

- `courseId` - the UUID of a course

### Permissions

- Admin and up

### Validator

- [updateCourseValidator](validators.md#updateCourseValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Course not found
- 500 **Internal Server Error**

## Delete a course by ID

### Endpoint

`DELETE` `/:courseId`

### Path Parameters

- `courseId` - the UUID of a course

### Permissions

- Admin and up

### Validator

- [deleteCourseValidator](validators.md#deleteCourseValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Course not found
- 500 **Internal Server Error**
