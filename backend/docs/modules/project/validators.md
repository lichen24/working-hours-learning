# Project Validators

All the validators of the [Project module](module.md).

## getAllProjectsValidator

```ts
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

## getProjectByIdValidator

```ts
const getProjectByIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})
```

## getProjectByUserIdValidator

```ts
const getProjectByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

## createProjectValidator

```ts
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
    deadLine: z.string().datetime(),
    languages: z.string().min(3).max(3).array(),
  }),
})
```

## addNotesOnProjectValidator

```ts
const addNotesOnProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})
```

## addStudentOnProjectValidator

```ts
const addStudentOnProjectValidator = z.object({
  params: z.object({
    projectPhaseId: z.string(),
  }),
  body: z.object({
    userId: z.string(),
  }),
})
```

## startNewPhaseValidator

```ts
const startNewPhaseValidator = z.object({
  body: z.object({
    startDate: z.string().datetime(),
  }),
  params: z.object({
    projectId: z.string(),
  }),
})
```

## updateProjectValidator

```ts
const updateProjectValidator = z.object({
  body: z.object({
    name: z.string().min(2).max(40).optional(),
    description: z.string().min(0).max(150).optional(),
    isUnderNDA: z.boolean().optional(),
    type: z.enum([ProjectType.INTERNAL, ProjectType.EXTERNAL]).optional(),
    status: z
      .enum([
        ProjectStatus.UPCOMING,
        ProjectStatus.ONGOING,
        ProjectStatus.COMPLETED,
      ])
      .optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  }),
  params: z.object({
    projectId: z.string(),
  }),
})
```

## updateProjectNotesValidator

```ts
const updateProjectNotesValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})
```

## deleteProjectNotesValidator

```ts
const deleteProjectNotesValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
})
```
