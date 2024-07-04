# Backend style guide

While working on `Project Gate 2.0`, you are **required** to follow this style guide and follow general coding principles. Everything mentioned below has been agreed upon with the team that started the project. This guide is here to make sure the code quality in every file is up to the standards we are looking for in `Project Gate 2.0`

## Naming conventions

- Variables and Functions: Use camelCase.

```typescript
const courseId = z.string()
const userId = z.string()
```

## Commenting and documentation

- Single-line Comments: Use for brief explanations.

```typescript
// This function retrieves user data by ID
```

- Multi-line Comments: Use for more detailed explanations or complex logic.

```typescript
/**
 * Retrieves user data by ID.
 * @param userId - The ID of the user to retrieve
 * @returns The user data
 */
function getUserById(userId: string): User { ... }
```

## Import organization (Not necessary)

_This is not required as it does not change anything functionally. It is just for visual clarity._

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

- We do not use `try-catch` blocks for error handling. Instead we use status codes defined in [errors.ts](../../src/utils/errors.ts) while handling errors.

- Take the error handling into use by importing `RequestError` from `errors.ts`

  ```typescript
  import { RequestError } from "../../utils/errors"
  ```

- Example of use

  ```typescript
  if (!user) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.")
  }

  if (user.privilege === Privilege.STUDENT) {
    throw new RequestError(
      StatusCodes.FORBIDDEN,
      "You do not have the privilege required to use this action."
    )
  }
  ```

## Route testing and validation

- Write documentation for routes after they are completed.
- Create .rest files for route testing.

Example .rest file:

```https
# Get User By ID
GET http://localhost:3001/api/v1/user/:userid
Content-Type: application/json
Cookie: auth-token=TOKEN_HERE
```

- Request Validation: Validate incoming requests using a schema validation library like Zod.

```typescript
export const updateProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40),
    description: z.string().min(0).max(150),
    scope: z.enum(["INTERNAL", "EXTERNAL"]),
    managerId: z.string().optional(),
    ownerId: z.string(),
    status: z.enum(["OPEN", "ONGOING", "COMPLETED"]),
    start: z.string(),
    end: z.string(),
    languages: z.string().min(2).max(2).array(),
    logo: z.any(),
  }),
})
```

## Version control and collaboration

- GitLab is used for version control.

  - Make sure you have created a branch for yourself when working on the code.

- Code reviews will be conducted when enough new functions have been accomplished.

  - Code reviews are done by experienced `team leaders` and `project owners`.

- Follow our `conventional commits` guide for proper commit styling.

  - A detailed guide for expected [commits](../git_commits/conventional_git_commits.md)

    ```text
    feat: add user authentication
    fix: correct validation logic for user input
    ```

## Best practices

- Fix issues promptly and contact other team members if you are unable to do so yourself.
- Be accountable for mistakes you have made.
- Use Prettier to maintain consistent code formatting.
- Use ESLint to enforce code quality and consistency.

## Schema guide

Below you will find instructions for how `Prisma` schemas are expected to be made.

### Prisma schema

---

```prisma
model User {
    id               String        @id @default(uuid())
    firstName        String
    lastName         String
    bio              String?       @db.VarChar(500)
    email            String        @unique @db.VarChar(50)
    password         String

    managedProjects  Project[]     @relation("manager")
    ownedProjects    Project[]     @relation("owner")

    @@map("users")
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
    - For example the first migration should always look like this: `datetimenumbers_01_init`. The `datetimenumbers` are generated automatically
