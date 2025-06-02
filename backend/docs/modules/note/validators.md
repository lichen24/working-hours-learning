# Note Validators

All the validators of the [Note module](module.md).

## getNotesByUserValidator

```ts
const getNotesByUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
})
```

## createNoteValidator

```ts
const createNoteValidator = z.object({
  body: z.object({
    userTarget: z.string(),
    userWriter: z.string(),
    note: z.string(),
  }),
})
```

## updateNoteValidator

```ts
const updateNoteValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
  body: z.object({
    note: z.string(),
  }),
})
```

## deleteNoteValidator

```ts
const deleteNoteValidator = z.object({
  params: z.object({
    noteId: z.string(),
  }),
})
```
