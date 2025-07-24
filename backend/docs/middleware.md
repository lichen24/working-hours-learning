# Middleware | 22.05.2024

## Authentication

Currently there are three authentication middlewares.

- verifyAndContinue: Only tries to populate `req.user` and if the token verification fails the request handling continues.
- verifyOrThrow: Tries to populate `req.user`, if token verification fails then throw an error at the user.
- permissionCheck: Checks if a user is requesting their own information (userId) if it isnt, the middleware then checks if the requesting user has permissions to view that information.

### Notice!

This middleware should always be first when adding them to routes.  
There might be situations when other middleware require the `req.user` to be populated.

## Validator

The validator middleware validated the request that has been sent to the endpoint.  
If validation fails, the Zod Error object is send in the response with a message about the validation error(s).

**Example:**

```ts
const createUserValidation = z.object({
  body: z.object({
    firstName: z.string().min(2).max(50);,
    lastName: z.string().min(2).max(50);,
    email: z.string().email(),
    enrollmentYear: z.number(),
    password: z.string()
        .max(40, { message: "Password must be 40 characters or fewer." })
        .min(8, { message: "Password must be at least 8 characters long." })
        .refine((val) => /[A-Z]/.test(val), {
            message: "Password must contain at least one uppercase letter.",
        })
        .refine((val) => /[a-z]/.test(val), {
            message: "Password must contain at least one lowercase letter.",
        })
        .refine((val) => /\d/.test(val), {
            message: "Password must contain at least one digit.",
        })
        .refine((val) => /[\W_]/.test(val), {
            message: "Password must contain at least one special character.",
        });,
  }),
  params: z.object({}), // If the object is empty it is not needed in the validation object. This is here as an example.
  query: z.object({})
});
```

## Error handler

Handler error responses.
For creating errors use StatusCodes library to get the error status code needed.  
When throwing errors you should use the RequestError error object

**Example:**

```ts
if (!user) {
  throw new RequestError(StatusCodes.BAD_REQUEST, "User not found.")
}
```

## Request Logger

This middleware just logs every request in this format

```log
--------------------------------------------------------------
  Method:{method}
  Path:  {path}
  Body:  {body}
--------------------------------------------------------------
```

## Unknown endpoint

This middleware just default non-valid routes to 404 with an error message of "unknown endpoint"

## Multipart Form

Simple multipart from parser.  
For images you should use sharp to transform the images to a more optimized format.

**Example:**

```ts
const newImageBuffer = await sharp(imageBuffer)
  .resize(256, 256)
  .webp()
  .toBuffer()
```

## Permission

This middleware will check the token for the current user to see if they have permission
If it fails it will give error telling no authentication

**Example:**

```ts
projectWeekRouter.post(
  "/projectWeek",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(createProjectWeek),
  projectWeekController.createNewProjectWeek
)
//permissions that are available admin and superadmin can get access to these all except admin cannot access superadmin specific routes
export const permissionMiddleware = {
  isSome,
  isQA,
  isAdmin,
  isSuperAdmin,
  isSM,
}
```
