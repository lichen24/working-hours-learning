# Student Profile Validators

All the validators of the [Student Profile module](module.md).

## getStudentProfileByUserIdValidator

```ts
const getStudentProfileByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

## updateStudentProfileValidator

```ts
const updateStudentProfileValidator = z.object({
  body: z.object({
    studyTrackId: z.string().optional(),
    competenceTrackId: z.string().optional(),
    enrollmentYear: userValidator.enrollmentYearValidator.optional(),
  }),
  params: z.object({
    userId: z.string(),
  }),
})
```
