# Course Validators

All the validators of the [Course module](module.md).

## getCourseValidator

```ts
const getCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```

## getCourseByUserIdValidator

```ts
const getCourseByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

## addStudentToCourseValidator

```ts
const addStudentToCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
  body: z.object({
    userId: z.string(),
  }),
})
```

## createCourseValidator

```ts
const createCourseValidator = z.object({
  body: z.object({
    name: z.string({ message: "Course name cannot be empty" }),
    isActive: z.boolean(),
    isInternship: z.boolean(),
    requiredHours: z.number(),
  }),
})
```

## updateCourseValidator

```ts
const updateCourseValidator = z.object({
  body: z.object({
    name: z.string().optional(),
    isActive: z.boolean().optional(),
    isInternship: z.boolean().optional(),
    requiredHours: z.number(),
  }),
  params: z.object({
    courseId: z.string(),
  }),
})
```

## deleteCourseValidator

```ts
const deleteCourseValidator = z.object({
  params: z.object({
    courseId: z.string(),
  }),
})
```
