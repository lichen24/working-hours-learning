# Backend style guide

While working on `Project Gate 2.0`, you are **required** to follow this style guide and follow general coding principles. Everything mentioned below has been agreed upon with the team that started the project. This guide is here to make sure the code quality in every file is up to the standards we are looking for in `Project Gate 2.0`.

## Table of content

- [General](#general)
- [Naming conventions](#naming-conventions)
- [Commenting](#commenting)
- [Importing](#import-organization)
- [Named exports](#named-exports)
- [Functions](#functions)
- [Error handling](#error-handling)
  - [Example](#example-of-use)
- [If statements](#if-statements)
- [Route testing](#route-testing-and-validation)
- [Version control](#version-control-and-collaboration)
- [Schema guide](#schema-guide)
  - [Prisma schema](#prisma-schema)
  - [Prisma migrations](#prisma-migrations)

## General

- Fix issues promptly and contact other team members if you are unable to do so yourself.
- Be accountable for mistakes you have made.
- `Prettier` extension is **required** for maintaining consistent code format.
  - Enable `format on save` from the editor settings.
    - A detailed setup guide [here](https://www.alphr.com/auto-format-vs-code/)
- The use of `ESLint` extension is **required**. This enforces code quality and consistency.
- `Code Spell Checker` extension is **required**. This enforces code quality and consistency.
  - **DO NOT** disable `ESLint` in **ANY WAY**
  - `ESLint` errors need to be fixed before you commit anything
- `BetterComments` is an optional extension that helps make certain comments stand out more. For example adding `TODO` at the start of the comment will recolor the comment.

## Naming conventions

- Variables and Functions: Use camelCase.
- Always use `const`, if necessary use `let`. **Avoid** the use of `var`

```typescript
const courseId = z.string()
let hello = "Hi"
```

- Validators are named based on their purpose and have to contain `Validator` at the end.

  - Example:

  ```tsx
  const createUserValidator = z.object({
    body: z.object({
      firstName,
      lastName,
      email,
      password,
      enrollmentYear: enrollmentYearValidator,
      studyTrackId: z.string(),
      competenceTrackId: z.string(),
    }),
  })
  ```

- Functions in `controller` and `service` have to contain specifics in their names, eg. `getUser`, `deleteUser`, `getProjectByUserId`. Names cannot be only `get`, `create`, etc.

## Commenting

- Single-line Comments: Use for brief explanations.

```typescript
// This function retrieves user data by ID
```

- Multi-line Comments: Use for more detailed explanations or complex logic.

```tsx
/*

*/
```

- JSDoc Comments: Use for more detailed explanations or complex logic.

```tsx
/**
 *
 */
export const braaaains = () => {}
```

## Import organization

`VSCode` has a shortcut for this action. By pressing `Shift-Alt-O`, the imports will be organized in the following order.

- Imports: Organize imports in the following sequence:
  1. Node.js built-in modules
  2. Third-party modules
  3. Internal modules

```typescript
import fs from "fs" // Node.js built-in
import express from "express" // Third-party
import { getUserById } from "./services/userService" // Internal
```

There is also the possibility of enabling organization on save.

You need to open the user preferences JSON.

- Windows / Linux: `Ctrl + Shift + P`
- Mac: `Command + Shift + P`

And search for `Preferences: Open User Settings (JSON)`

You need to put this in you configuration:

```json
"editor.codeActionsOnSave": {
    "source.organizeImports": true,
}
```

## Named exports

Don't use `export default` on this project. It has been decided that `exports` have been used inconsistently and we want the code to be consistent. `Export default` my break naming when importing.

```tsx
// Do this
export const bar = () => {}
```

```tsx
// Do not do this
const foo = () => {}

export default foo
```

## Functions

We are using only arrow functions for code consistency.

```tsx
const foo = () => {}
```

## Error handling

- We do not use `try-catch` blocks for error handling. This is done in the background. Instead we use status codes defined in [errors.ts](../../src/utils/errors.ts) while handling errors.

  - Take the error handling into use by importing `RequestError` from `errors.ts`

  ```typescript
  import { RequestError } from "../../utils/errors"
  ```

- Provide descriptive error messages, unless it may pose a security risk.

### Example of use

```typescript
const create = async (input: Prisma.PeerAssessmentUncheckedCreateInput) => {
  if (input.assessorId === input.assessedId) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You cannot peer assess yourself!"
    )
  }

  const existingPeerAssessment = await client.peerAssessment.findMany({
    where: { assessedId: input.assessedId, assessorId: input.assessorId },
  })

  if (existingPeerAssessment.length > 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You have already assessed this person!"
    )
  }
```

## If statements

- For code consistency use brackets with if statements

```typescript
if (condition) {
  // if-statement
}
```

## Route testing and validation

- Write documentation for routes after they are completed.
- Create .rest files for route testing.

Example .rest file:

```https
# Get User By ID
GET http://localhost:3001/api/v1/user/:userId
Content-Type: application/json
Cookie: auth-token=TOKEN_HERE
```

- Request Validation: Validate incoming requests using Zod.

```typescript
const createProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    isUnderNDA: z.boolean(),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]),
    status: z.enum([
      ProjectStatus.UPCOMING,
      ProjectStatus.ONGOING,
      ProjectStatus.COMPLETED,
    ]),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    languages: z.string().min(3).max(3).array(),
  }),
})

const startNewPhaseValidator = z.object({
  body: z.object({
    startDate: z.string().datetime(),
  }),
  params: z.object({
    id: z.string(),
  }),
})

const getAllProjectsValidator = z.object({
  query: z.object({
    status: z
      .enum([
        ProjectStatus.UPCOMING,
        ProjectStatus.ONGOING,
        ProjectStatus.COMPLETED,
      ])
      .optional(),
  }),
})
```

## Version control and collaboration

- `GitLab` is used for version control.

  - Make sure you have created a branch for yourself when working on the code.

- Code reviews will be conducted when enough new functions have been accomplished.

  - Ideally made every other week.
  - Code reviews are done by experienced team members decided inside the team or by an external experienced person.

- Follow our `conventional commits` guide for proper commit styling.

  - A detailed guide for expected [commits](../git_commits/conventional_git_commits.md)

    ```text
    feat: add user authentication
    fix: correct validation logic for user input
    ```

## Schema guide

Below you will find instructions for how `Prisma` schemas are expected to be made.

### Prisma schema

---

```prisma
model StudentProfile {
  id                String @id @default(uuid())
  user              User   @relation(fields: [id], references: [id])

  hasGraduated      Boolean @default(false)
  enrollmentYear    Int

  studyTrackId      String
  studyTrack        StudyTrack @relation(fields: [studyTrackId], references: [id])

  competenceTrackId String
  competenceTrack   CompetenceTrack @relation(fields: [competenceTrackId], references: [id])

  @@map("student_profiles")
}
```

- Use PascalCase for model names and camelCase for field names.
- Define relations clearly and use meaningful names for relation fields.
- Always map the model in plural like `"users"` instead of `"user"`. As this will be the name that will be showing up as the table name in the database.

### Prisma migrations

---

- When making a migration, you will be prompted to name the migration

- The first migration is **always** named 01_init and there should be no second migration file before the product is in production

  - If the first migration already exists, you should delete the migration before applying a new one
  - From second migration onwards there cannot be any breaking changes to the database

- Always have the number of the migration first, e.g. 01, 02, 03. This helps keep track of the migrations.
  - The second part should be the name for the migration
    - For example the first migration should always look like this: `{datetime}_01_init`. The `{datetime}` is generated automatically
