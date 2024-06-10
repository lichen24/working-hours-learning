# Backend coding conduct

### Naming Conventions

- Variables and Functions: Use camelCase.

```typescript
const courseId = z.string()
const userId = z.string()
```

### Commenting and Documentation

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

### Code Organization (Not necessary)

- Imports: Organize imports in the following sequence:
  1. Node.js built-in modules
  2. Third-party modules
  3. Internal modules

```typescript
import fs from "fs" // Node.js built-in
import express from "express" // Third-party
import { getUserById } from "./services/userService" // Internal
```

### Error Handling

- Handle errors gracefully and provide meaningful error messages.
- Use try-catch blocks where necessary and avoid leaving unhandled promises.

### Testing

* Route Testing: Create .rest files for route testing.
* Documentation: Write documentation for routes after they are completed.
Example .rest File
```https
# Get User By ID
GET http://localhost:3001/api/v1/user/:userid
Content-Type: application/json
Cookie: auth-token=TOKEN_HERE
```

## API Design and RESTful Principles
* RESTful Routes: Follow RESTful principles for designing routes. Use appropriate HTTP methods and status codes.
```https
GET /users/:id       // Get a user by ID
POST /users          // Create a new user
PUT /users/:id       // Update a user by ID
DELETE /users/:id    // Delete a user by ID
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

## Version Control and Collaboration

- Use GitLab for version control
- Code Reviews: Code reviews will be conducted when the dev branch and main branch get merged by an owner.
- Commit Messages: Use meaningful and descriptive commit messages.

You can find a more detailed commit guide [here](https://git.dc.turkuamk.fi/cataclysm/pg2.0-backend/-/blob/dev/docs/starter/conventional_git_commits.md?ref_type=heads)

```text
feat: add user authentication
fix: correct validation logic for user input
```

### Best Practices

- Fix Issues Promptly: Do not leave issues for others to fix. Address problems as soon as they are identified.
- Consistent Formatting: Use a formatter like Prettier to maintain consistent code formatting.
- Linting: Use ESLint to enforce code quality and consistency.

## Schema Guide

### Prisma Schema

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

- Naming Conventions: Use PascalCase for model names and camelCase for field names.

- Define relations clearly and use meaningful names for relation fields.

- Always map the model in plural like `"users"` instead of `"user"`.

### Migrations

- Keep migration files organized and provide meaningful names for each migration.
- Always have the number of the migration first, e.g. 01, 02, 03. This helps keep track of the migrations.

### Database Configuration

- Ensure the database configuration is stored securely and not hard-coded in the application code. Use environment variables.
