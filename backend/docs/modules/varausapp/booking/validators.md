# Booking Validators

All the validators of the [Booking module](module.md).

## getBookingByIdValidator

```ts
const getBookingByIdValidator = z.object({
  params: z.object({
    bookingId: z.string().uuid(),
  }),
})
```

## getBookingsByReservableIdValidator

```ts
const getBookingsByReservableIdValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})
```

## getBookingsByUserIdValidator

```ts
const getBookingsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string().uuid(),
  }),
})
```

## createBookingValidator

```ts
const createBookingValidator = z.object({
  body: z.object({
    date: z.string().datetime(),
    startTime: z.number().min(0).max(23),
    endTime: z.number().min(0).max(23),
  }),
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})
```

## deleteBookingValidator

```ts
const deleteBookingValidator = z.object({
  params: z.object({
    bookingId: z.string().uuid(),
  }),
})
```
