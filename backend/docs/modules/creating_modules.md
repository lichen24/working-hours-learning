# Creating Modules

[Folder structure](#folder-structure)

[Module file structure](#module-file-structure)

- [Controller](#controller)
  - [Example](#controller-example)
- [Router](#router)
  - [Example](#router-example)
- [Service](#service)
  - [Example](#service-example)
- [Validator](#validator)
  - [Example](#validator-example)

[Doc file structure](#doc-file-structure)

- [Examples](#doc-file-example)

## Folder structure

The backend is organized into different modules, each containing a feature and its possible sub-modules. Example:

src/modules/users/

- user.controller.ts
- user.routes.ts
- user.service.ts
- user.validation.ts // If required for validating requests

If you want to create modules, you can use these modules as an example.

See example folder [here](../../src/modules/users/)

**Remember to register the route in index.ts file**

## Module file structure

### **Controller**

Controller handles `HTTP` requests by using implemented service methods and sending responses back to the client. Using `express` is required. These responses and requests are in the form of `JSON`

`Request` and `Response` should be imported from express to make requests and send responses. In addition `StatusCodes` and the related service should be imported.

Those are the bare minimum imports, depending on needs, there might be many more imports.

Functions here call methods created in the `service` file. These functions will return the data as a `JSON` response and an `HTTP status code`. There are different kinds of returnable status codes (200-OK, 201-Created, 400-Bad Request, etc.).

#### Controller example

```typescript
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { studentProfileService } from "./studentProfile.service"

const getStudentProfileByUserId = async (req: Request, res: Response) => {
  const studentProfile = await studentProfileService.getStudentProfileByUserId(
    req.params.userId
  )

  res.json(studentProfile)
}

const createOrModifyStudentProfile = async (req: Request, res: Response) => {
  await studentProfileService.createOrModifyStudentProfile(
    req.params.userId,
    req.body
  )

  res.sendStatus(StatusCodes.OK)
}

export const studentProfileController = {
  getStudentProfileByUserId,
  createOrModifyStudentProfile,
}
```

### **Router**

First `express` should be imported. This is used to define and group routes. These routes act as paths through which the application responds to client requests.

Next the `controller` for the related path should be imported. Controller handles route related requests.

After these you can import everything else that is necessary for the route functions.

After imports, a new `router` instance should be created.

Now you can start defining routes. These may include `get`, `post`, `put`, `delete`, `update` routes. Most routes include at least `get` and `post` routes.

#### Router example

```typescript
import express from "express"
import { studentProfileController } from "./studentProfile.controller"

export const studentProfileRouter = express.Router()

studentProfileRouter.get(
  "/:userId",
  studentProfileController.getStudentProfileByUserId
)
studentProfileRouter.post(
  "/:userId",
  studentProfileController.createOrModifyStudentProfile
)
```

### **Service**

In `service` the most important imports are tables and client from `prisma` and `validator` from the related path. 

Here you will create the functions that fetch data from or modify existing data in the database. Such functions can be getting existing data by using certain identifiers, like IDs, or creating new data in an existing table.

#### Service example

This is not a great example as the `validator` is not in use but it should give some insight into how the content might look like.

```typescript
import { StudentProfile } from "@prisma/client"
import client from "../../../db/prisma"
import { profileValidator } from "./studentProfile.validator"

const getStudentProfileByUserId = async (userId: string) => {
  return await client.studentProfile.findUnique({
    where: { id: userId },
  })
}

const createOrModifyStudentProfile = async (
  userId: string,
  profile: Omit<StudentProfile, "id">
) => {
  await client.studentProfile.upsert({
    where: { id: userId },
    update: profile,
    create: { id: userId, ...profile },
  })
}

export const studentProfileService = {
  getStudentProfileByUserId,
  createOrModifyStudentProfile,
}
```

### **Validator**

In this project we are using `zod` library for data validation. This library makes sure the data sticks to the format we expect.

Most of the time only `zod` is being imported. There might be additional imports depending on use-case.

#### Validator example

In the past we used `bigint` as IDs but that was causing problems as it had to be converted to `string` at some point to properly handle IDs. We are now using `UUID (Universally Unique Identifiers)` as it is much simpler to handle.

```typescript
import { z } from "zod"
import { userValidator } from "../user.validator"

const updateProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().uuid(),
    competenceTrackId: z.string().uuid(),
    enrollmentYear: userValidator.enrollmentYearValidator,
  }),
})

export const profileValidator = {
  updateProfileValidator,
}
```

## Doc file structure

### Name of module

`/api/v1/module_name`  

Example: `/api/v1/user`

### Name of endpoint

**Endpoint:** `TYPE /route`  
Write the endpoint route.  
    Example: `GET /:userId`

**Path parameters:**

- `parameter`: Explain parameter

**Query parameters:**

List query parameters if there are any.

**Response:**

List possible responses.  
Examples:  

- 200 OK  
- 500 Internal Server Error

**JSON response examples:**

Type example is enough, but a proper JSON response with fake data would be better.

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

### Submodules

Submodules should be mentioned here if there are any. There should also be a link to the documentation.

### Doc file example

Here are a few different examples how the module docs have been created:

- [Peer assessment](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/peer_assessment_module.md?ref_type=heads)
- [User](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/user_module.md?ref_type=heads)
- [Project](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/modules/project_module.md?ref_type=heads)
