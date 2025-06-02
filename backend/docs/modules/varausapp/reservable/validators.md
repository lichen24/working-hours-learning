# Reservable Validators

All the validators of the [Reservable module](module.md).

## getAllReservableValidator

```ts
const getAllReservableValidator = z.object({
  query: z.object({
    type: z
      .enum([
        ReservableType.Computer,
        ReservableType.MeetingSpace,
        ReservableType.Item,
      ])
      .optional(),
  }),
})
```

- type: [ReservableType](enums.md#ReservableType)

## getReservableValidator

```ts
const getReservableValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})
```

## createReservableValidator

```ts
const createReservableValidator = z.object({
  body: z.object({
    name: z.string().min(1).max(20),
    location: z.string().min(1).max(30),
    type: z.enum([
      ReservableType.Computer,
      ReservableType.MeetingSpace,
      ReservableType.Item,
    ]),
    isEnabled: z.boolean().optional(),
  }),
})
```

- type: [ReservableType](enums.md#ReservableType)

## updateReservableValidator

```ts
const updateReservableValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
  body: z.object({
    name: z.string().min(1).max(20).optional(),
    location: z.string().min(1).max(30).optional(),
    type: z
      .enum([
        ReservableType.Computer,
        ReservableType.MeetingSpace,
        ReservableType.Item,
      ])
      .optional(),
    isEnabled: z.boolean().optional(),
  }),
})
```

- type: [ReservableType](enums.md#ReservableType)
