# Application Validators

All the validators of the [Application module](module.md).

## getApplicationsByUserIdValidator

```ts
const getApplicationsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  query: z.object({
    status: z
      .enum([
        ApplicationStatus.OPEN,
        ApplicationStatus.ACCEPTED,
        ApplicationStatus.REJECTED,
      ])
      .optional(),
  }),
})
```

## getApplicationValidator

```ts
const getApplicationValidator = z.object({
  params: z.object({
    applicationId: z.string(),
  }),
})
```

## getApplicationsByProjectIdValidator

```ts
const getApplicationByProjectIdValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})
```

## getOpenPositionValidator

```ts
const getOpenPositionValidator = z.object({
  params: z.object({
    openPositionId: z.string(),
  }),
})
```

## getCountOfOpenPositionsOnProjectValidator

```ts
const getCountOfOpenPositionsOnProjectValidator = z.object({
  params: z.object({
    projectId: z.string(),
  }),
})
```

## createApplicationValidator

```ts
const createApplicationValidator = z.object({
  body: z.object({
    openPositionId: z.string(),
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(150, '"body" must be less than or equal to 150 characters.'),
  }),
})
```

## updateApplicationValidator

```ts
const updateApplicationValidator = z.object({
  body: z.object({
    priority: z
      .number()
      .min(0, '"priority" must be greater than or equal to 0')
      .max(2, '"priority" must be less than or equal to 2'),
    body: z
      .string()
      .max(150, '"body" must be less than or equal to 150 characters'),
  }),
  params: z.object({
    applicationId: z.string(),
  }),
})
```

## deleteApplicationValidator

```ts
const deleteApplicationValidator = z.object({
  params: z.object({
    applicationId: z.string(),
  }),
})
```
