## REST API endpoints

_23.11.2023_

Here's a growing list of most of the endpoints this server serves.

### Authentication

Token's are first read from the `Authorization` header and if a token is not found the `Authorization` cookie will be read. Tokens are sent in the Bearer token format `Bearer {YOUR_JSON_WEB_TOKEN_HERE}`.

###### Example Authorization header

`Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6Ikp...`

### User

#### Create a user

`POST` `/api/v1/user`
`Content-Type: application/json`

```json
{
  "firstName": "Matti",
  "lastName": "Meikäläinen",
  "email": "matti.meikalainen@turkuamk.fi",
  "password": "Password123", // Password must have at least one uppercase letter, one number and on lowercase letter
  "enrollmentYear": 2023
}
```

#### Logging in

`POST` `/api/v1/session`
`Content-Type: application/json`

```json
{
  "email": "matti.meikalainen@turkuamk.fi",
  "password": "Password123"
}
```

This endpoint should respond with a `Set-Cookie` header that contains a `httpOnly` bearer token.

#### Getting session info

`GET` `/api/v1/session`
`Content-Type: application/json`

**Note**: Requires a valid token!

This endpoint should be used for checking user authetication on the client side since it doesn't request anything from the database.

#### Getting user info

`GET` `/api/v1/user`
`Content-Type: application/json`

Request user info from the database.

###### Example response

```json
{
  "userId": "7125651222308061184",
  "email": "matti.meikalainen@turkuamk.fi",
  "isEmailConfirmed": false,
  "privilege": "ADMIN",
  "lastLogin": "2023-11-23T10:11:37.061Z"
}
```

**Note**: Requires a valid token!

### Project

#### Creating a project

`POST` `/api/v1/project`
`Content-Type: multipart/form-data`

**Note**: Requires a valid token with **admin privileges**!

Create a new project.

Request multipart goes as follows:

| Field name | Description                                      | Example Value | Type |
| ---------- | ------------------------------------------------ | ------------- | ---- |
| payload    | Contains the request json payload bellow         | `...payload`  | text |
| logo       | An image file for the logo (**jpeg** or **png**) |               | file |

An example json payload:

```json
{
  "name": "Diginavi", // Name of the project
  "description": "Diginavi description", // Project description max 150 characters
  "scope": "INTERNAL", // Project scope. Can be either INTERNAL or EXTERNAL
  "ownerId": "7125651222308061184", // Project owner's user id
  "status": "OPEN", // Project status. Can be either OPEN, ONGOING or COMPLETED
  "start": "2023-11-21T11:27:28Z", // Project start date
  "end": "2023-11-21T11:27:28Z", // Project end date
  "managerId": "7125651222308061184", // Project manager's id. Optional
  "languages": ["en", "fi"] // A list of language codes
}
```

#### Getting a list of projects

`GET` `/api/v1/project`
`Content-Type: application/json`

**Note**: Requires a valid token.

Snowflake id's can be used to sort the content based on creation date.
By default projects returned by the api are sorted by `start`.

###### Example response

```json
[
  {
    "id": "7125687434582425600",
    "name": "Mikon Projekti",
    "description": "Mikon koodiprojekti",
    "scope": "EXTERNAL", // Can be either INTERNAL or EXTERNAL
    "ownerId": "7125651222308061184",
    "status": "COMPLETED", // Can be either OPEN, ONGOING or COMPLETED
    "start": "2023-11-21T00:00:00.000Z",
    "end": "2023-11-21T00:00:00.000Z",
    "logoId": "7126061550812528640" // This field might be null
  },
  {
    "id": "7125651222308061184",
    "name": "Matin Projekti",
    "description": "Mikon koodiprojekti",
    "scope": "INTERNAL",
    "ownerId": "7125651222308061184",
    "status": "OPEN",
    "start": "2023-11-21T00:00:00.000Z",
    "end": "2023-11-21T00:00:00.000Z"
  }
]
```

#### Getting a project's logo

`GET` `/api/v1/project/logo/{LOGO_ID_HERE}`
`Content-Type: image/webp`

**Note**: Requires a valid token.

#### Getting a profile

`GET` `/api/v1/profile/{USER_ID_HERE}`
`Content-Type: application/json`

**Note**: Requires a valid token.

###### Example response

```json
{
  "firstName": "Mikko",
  "lastName": "Meikäläinen",
  "bio": "",
  "email": "mikko.meikalainen@turkuamk.fi",
  "privilege": "STUDENT", // Can be ADMIN, STAFF or STUDENT
  "lastLogin": "2023-11-23T10:11:37.061Z",
  "skills": [
    {
      "name": "React",
      "color": "42f5e9",
      "isDesired": true
    }
  ],
  "roles": [
    {
      "name": "Programmer",
      "color": "32a852",
      "isInterested": true
    },
    {
      "name": "UI/UX Designer",
      "color": "ef42f5",
      "isInterested": true
    }
  ],
  "hasGraduated": false,
  "enrollmentYear": 2023,
  "studyTrack": "PTIVIS",
  "competenceTrack": "SEPM"
}
```

#### Sending an application for a project

`POST` `/api/v1/application`
`Content-Type: application/json`

**Note**: Requires a valid token!

Send an application for a project.

An example json payload:

```json
{
  "projectId": "7131459770753482752", // Project you want the application to be sent to
  "roleId": "7131441100996214789", // Role you're applying for
  "skillId": "7131441100996214784", // Skill you're applying for
  "courseId": "7131458376696856577",
  "priority": 0, // Can be 0-2 where 0 is the top priority
  "body": "I'm applying for this project because I'm..." // Max 150 characters
}
```

You have three priorities you can "use" per an active course. For example if you send an application for a project with `priority` 0, you have now used that priority until your course changes.

