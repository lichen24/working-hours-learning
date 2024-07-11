# Backend style guide

While working on `Project Gate 2.0`, you are **required** to follow this style guide and follow general coding principles. Everything mentioned below has been agreed upon with the team that started the project. This guide is here to make sure the code quality in every file is up to the standards we are looking for in `Project Gate 2.0`.

TypeScript familiarity mention Docs something

## General

- Fix issues promptly and contact other team members if you are unable to do so yourself.
- Be accountable for mistakes you have made.
- You are **required** `Prettier` to maintain consistent code formatting.
  - Add format on save guide
- You are **required** `ESLint` to enforce code quality and consistency.
  - **DO NOT** disable `ESLint` in **ANY WAY**
  - `ESLint` errors need to be fixed before you commit anything
- Optional extension BetterComments

## Named exports

**Never** export default

```tsx
export default yadayda()
```

## Functions

Use arrow functions

```tsx
const asd = async () => {
  something
}
```

## Naming conventions

- Variables and Functions: Use camelCase.

```typescript
const courseId = z.string()
const userId = z.string()
```

- Always use `const`, if necessary use `let`. **Avoid** the use of `var`

  - `const` is used for variables that are immutable (not modifiable)

- createUserValidator for Validators. Validator after every validator.

- Controller functions should contain specifics in names. BY_ID, GETALL_peerassessments
  - Service without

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
const asd = async () => {
  something
}
```

## Import organization

Add guide for setting format on save and shortcut shift-alt-o

- Imports: Organize imports in the following sequence:
  1. Node.js built-in modules
  2. Third-party modules
  3. Internal modules

```typescript
import fs from "fs" // Node.js built-in
import express from "express" // Third-party
import { getUserById } from "./services/userService" // Internal
```

## Error handling

- We do not use `try-catch` blocks for error handling. This is done in the background. Instead we use status codes defined in [errors.ts](../../src/utils/errors.ts) while handling errors.

  - Take the error handling into use by importing `RequestError` from `errors.ts`

  ```typescript
  import { RequestError } from "../../utils/errors"
  ```

- Provide descriptive error messages, unless it may pose as a security risk.

### Example of use (find better example)

```typescript
if (!user) {
  throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.")
}

if (user.privilege === Privilege.STUDENT) {
  throw new RequestError(
    StatusCodes.FORBIDDEN,
    "You do not have the privilege required to use this action." // <- This is a descriptive error message>
  )
}
```

## If statements

- Use brackets with if statements, unless you instantly return and it fits on one line.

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
const updateProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    scope: z.enum(["INTERNAL", "EXTERNAL"]),
    managerId: z.string().optional(),
    ownerId: z.string(),
    status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
    languages: z.string().min(2).max(2).array(),
  }),
  Add Params and query
})
```

## Version control and collaboration

- `GitLab` is used for version control.

  - Make sure you have created a branch for yourself when working on the code.

- Code reviews will be conducted when enough new functions have been accomplished.

  - Ideally made every other week.
  - Code reviews are done by experienced team members decided inside the team or an external experienced person.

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
