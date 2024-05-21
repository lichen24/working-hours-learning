# User Module

``/api/v1/user``

## Get user

**Endpoint:** `GET /:userId`

**Path Parameters:**
- `userId`: The unique identifier of the user (UUID)

**Query Parameters:**
- `type (optional)`: "FULL" or "SIMPLE", defaults to "FULL"
    - `SIMPLE`: Gives basic information, like names, email, priviledge
    - `FULL`: Gives full profile information, from competence tracks to courses.

**Response:**
- 500 Internal Server Error
- 200 OK


## Create user

**Endpoint:** `POST /`

**Body:**  
```typescript
{
    firstName: string
    lastName: string
    email: string
    enrollmentYear: number,
    password: string
}
```

**Password Requirements:**
- Min length is 8
- Max length is 40
- The password must contain atleast one uppercase and one lowercase letter
- The password must contain one digit, and one symbol

**Response:**
- 500 Internal Server Error
- 400 Bad Request
    - Too common of a password
- 409 Conflict
    - User already exists
- 200 OK

## Student Profile
This documentation exist in another file to keep the seperation clean.  
[Student Profile](./student_profile_submodule.md)