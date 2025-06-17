# User Validators

All the validators of the [User module](module.md).

## firstName

```ts
const firstName = z.string().min(1).max(50)
```

## lastName

```ts
const lastName = z.string().min(1).max(50)
```

## email

```ts
const email = z
  .string()
  .email()
  .refine(
    (email) =>
      email.endsWith("@edu.turkuamk.fi") || email.endsWith("@turkuamk.fi")
  )
```

## enrollmentYearValidator

```ts
const enrollmentYearValidator = z
  .number()
  // for e.g year must be 2023 - 8 so 2015
  .refine((year) => year >= new Date().getUTCFullYear() - 8)
  // You cannot set an enrollment year in the future
  .refine((year) => year <= new Date().getUTCFullYear())
```

## password

```ts
const password = z
  .string()
  .max(40, { message: "Password must be 40 characters or fewer" })
  .min(8, { message: "Password must be at least 8 characters long" })
  .refine((val) => /[A-Z]/.test(val), {
    message: "Password must contain at least one uppercase letter",
  })
  .refine((val) => /[a-z]/.test(val), {
    message: "Password must contain at least one lowercase letter",
  })
  .refine((val) => /\d/.test(val), {
    message: "Password must contain at least one digit",
  })
  .refine((val) => /[\W_]/.test(val), {
    message: "Password must contain at least one special character",
  })
```

## getUserValidator

```ts
const getUserValidator = z.object({
  query: z.object({
    type: z.enum(["FULL", "SIMPLE"]).default("FULL"),
  }),
  params: z.object({
    userId: z.string().optional(),
  }),
})
```

## getUsersAdminValidator

```ts
const getUsersAdminValidator = z.object({
  params: z.object({
    studentActivityStatus: z.enum(["ACTIVE", "INACTIVE", "GRADUATED"]),
  }),
})
```

## getCounts

```ts
const getCounts = z.object({
  query: z.object({
    countOf: z.enum(["AVAILABLE", "INTERN"]),
  }),
})
```

## getUserByIdValidator

```ts
const getUserByIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

## createUserValidator

```ts
const createUserValidator = z.object({
  body: z.object({
    firstName,
    lastName,
    email,
    password,
    enrollmentYear: enrollmentYearValidator,
    studyTrackId: z.string(),
    competenceTrackId: z.string(),
    studentId: z.string(),
  }),
})
```

- [firstName](validators.md#firstName)
- [lastName](validators.md#lastName)
- [email](validators.md#email)
- [password](validators.md#password)
- [enrollmentYearValidator](validators.md#enrollmentYearValidator)

## adminCreateUserValidator

```ts
const adminCreateUserValidator = z.object({
  body: z.object({
    firstName,
    lastName,
    email: z.string().email(),
    password,
    enrollmentYear: enrollmentYearValidator,
    studyTrackId: z.string(),
    competenceTrackId: z.string(),
    studentId: z.string(),
  }),
})
```

- [firstName](validators.md#firstName)
- [lastName](validators.md#lastName)
- [password](validators.md#password)
- [enrollmentYearValidator](validators.md#enrollmentYearValidator)

## updateUserValidator

```ts
const updateUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    firstName: firstName.optional(),
    lastName: lastName.optional(),
    password: password.optional(),
    bio: z.string().max(500).nullish(),
    discordUsername: z.string().nullish(),
    linkedInLink: z.string().nullish(),
    isAvailable: z.boolean().optional(),
  }),
})
```

- [firstName](validators.md#firstName)
- [lastName](validators.md#lastName)
- [password](validators.md#password)

## confirmUserEmailValidator

```ts
const confirmUserEmailValidator = z.object({
  query: z.object({
    token: z.string(),
    userId: z.string(),
  }),
})
```

## requestPasswordResetValidator

```ts
const requestPasswordResetValidator = z.object({
  body: z.object({
    email: email,
  }),
})
```

- [email](validators.md#email)

## resetPasswordValidator

```ts
const resetPasswordValidator = z.object({
  body: z.object({
    resetToken: z.string().min(1, "Reset token is required"),
    newPassword: password,
  }),
})
```

- [password](validators.md#password)
