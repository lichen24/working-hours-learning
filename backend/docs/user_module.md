# User Module

`/api/v1/user`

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

**SIMPLE:**

```typescript
{
    id: string,
    firstName: string,
    lastName: string,
    email: string,
    bio: string,
    privilege: Privilege,
    lastLogin: Date,
}
```

**FULL:**

```typescript
{
    firstName: string,
    lastName: string,
    bio: string,
    email: string,
    privilege: Privilege,
    lastLogin: Date,
    roles: [ // RolesOnUser
        {
            role: { // The actual role
                name: string,
            }, 
            isInterested: boolean, // Whether the user is intereted in the role
        }
    ],
    skills: { // SkillsOnUser
        skill: { // The actual skill
            name: string
        },
        isDesired: boolean, // Whether the user is intereted in the skill
    },
    studentProfile: {
        hasGraduated: boolean,
        enrollmentYear: number,
        studyTrack: {
            name: string
        },
        competenceTrack: {
            name: string
        }
    },
}
```

```typescript
enum Privilege {
    ADMIN
    STUDENT
    STAFF
}
```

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

The Student Profile is a sub-module of the User Module. It manages the student-specific data and operations.  
The documnetation for it is [here](./student_profile_submodule.md)

## Validation

If required for validating requests, a user.validation.js file should be included in the module directory. This file will contain validation logic for the user data.
