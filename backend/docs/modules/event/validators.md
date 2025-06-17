# Event Validators

All the validators of the [Event module](module.md).

## createEventValidator

```ts
const createEventValidator = z.object({
  body: z.object({
    title: z.string(),
    description: z.string(),
    eventTypeId: z.string(),
    location: z.string(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime().optional(),
  }),
})
```

## createEventTypeValidator

```ts
const createEventTypeValidator = z.object({
  body: z.object({
    name: z.string(),
    image: z.string().optional(),
  }),
})
```

## updateEventValidator

```ts
const updateEventValidator = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    eventTypeId: z.string().optional(),

    location: z.string().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  }),
  params: z.object({
    eventId: z.string(),
  }),
})
```

## deleteEventValidator

```ts
const deleteEventValidator = z.object({
  params: z.object({
    eventId: z.string(),
  }),
})
```
