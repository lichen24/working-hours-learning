# Competence Track Validators

All the validators of the [Competence Track module](module.md).

## getCompetenceTrackValidator

```ts
const getCompetenceTrackValidator = z.object({
  params: z.object({
    competenceTrackId: z.string(),
  }),
})
```

## createCompetenceTrackValidator

```ts
const createCompetenceTrackValidator = z.object({
  body: z.object({
    fullName: z.string().min(1),
    shortName: z.string().min(1).max(2),
  }),
})
```

## updateCompetenceTrackValidator

```ts
const updateCompetenceTrackValidator = z.object({
  body: z.object({
    fullName: z.string().min(1),
    shortName: z.string().min(1).max(2),
  }),
  params: z.object({
    competenceTrackId: z.string(),
  }),
})
```
