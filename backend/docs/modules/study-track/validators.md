# Study Track Validators

All the validators of the [Study Track module](module.md).

## getStudyTrackByIdValidator

```ts
const getStudyTrackByIdValidator = z.object({
  params: z.object({
    studyTrackId: z.string(),
  }),
})
```

## createStudyTrackValidator

```ts
const createStudyTrackValidator = z.object({
  body: z.object({
    fullName: z.string(),
    shortName: z.string().min(1),
  }),
})
```
