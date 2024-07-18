# Booking module

`/api/v1/varausapp/booking`

## List all bookings

**Endpoint:** `GET /all`

**Description:** Retrieves a list of all bookings (computers, items, meeting spaces).

**Response Body:**

```typescript
// Response will be an array
const body: Booking[]

interface Booking {
  id: string
  userId: string
  reservableId: string
  date: Date
  startTime: number
  endTime: number
  createdAt: Date
  updatedAt: Date
  reservable: {
    id: string
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
    createdAt: Date
    updatedAt: Date
  }
  user: {
    id: string
    firstName: string
    lastName: string
  }
}
```

```typescript
enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Response:**

- 500 Internal Server Error
- 200 OK

## Get by booking id

**Endpoint:** `GET /by-booking/:bookingId`

**Path Parameters:**

- `bookingId`: The unique identifier of a booking (UUID)

**Return type:**

```typescript
interface Booking {
  id: string
  userId: string
  reservableId: string
  date: Date
  startTime: number
  endTime: number
  createdAt: Date
  updatedAt: Date
  reservable: {
    id: string
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
    createdAt: Date
    updatedAt: Date
  }
  user: {
    id: string
    firstName: string
    lastName: string
  }
}
```

```typescript
enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Zod schema:**

```typescript
const getBookingByIdValidator = z.object({
  params: z.object({
    bookingId: z.string().uuid(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No booking with this ID found!
- 400 Bad Request
  - Request validation failed
- 200 OK

## Get by reservable Id

**Endpoint:** `GET /by-reservable/:reservableId`

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Return type:**

```typescript
interface Booking {
  id: string
  userId: string
  reservableId: string
  date: Date
  startTime: number
  endTime: number
  createdAt: Date
  updatedAt: Date
  reservable: {
    id: string
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
    createdAt: Date
    updatedAt: Date
  }
  user: {
    id: string
    firstName: string
    lastName: string
  }
}
```

```typescript
enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Zod schema:**

```typescript
const getBookingsByReservableIdValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Request validation failed
- 200 OK

## Get by user id

**Endpoint:** `GET /by-user/:userId`

**Path Parameters:**

- `userId`: The unique identifier of an user (UUID)

**Return type:**

```typescript
interface Booking {
  id: string
  date: Date
  startTime: number
  endTime: number
  reservableId: string
  userId: string
  user: {
    id: string
    firstName: string
    lastName: string
    email: string
  }
  reservable: {
    id: string
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
    createdAt: Date
    updatedAt: Date
  }
}
```

```typescript
enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Zod schema:**

```typescript
const getBookingsByUserIdValidator = z.object({
  params: z.object({
    userId: z.string().uuid(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Request validation failed
- 200 OK

## Create a new booking

**Endpoint:** `POST /:reservableId`

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Body:**

```typescript
interface BookingCreate {
  date: string
  startTime: number
  endTime: number
}

// Zod schema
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

**Response:**

- 500 Internal Server Error
- 409 Conflict
  - Reservation overlaps with an existing reservation
- 404 Not Found
  - Reservable of ID {reservable.id} cannot be found
- 400 Bad Request
  - Reservable of ID {reservable.id} cannot be found
  - Cannot reserve anything past two weeks
- 200 OK

## Delete a booking

**Permissions:** Booking creator or Admin

**Endpoint:** `DELETE /:bookingId`

**Path Parameters:**

- `bookingId`: The unique identifier of a booking (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Booking of ID {unique} not found
- 401 Unauthorized
  - Unauthorized
- 200 OK

**Zod schema:**

```typescript
const deleteBookingValidator = z.object({
  params: z.object({
    bookingId: z.string().uuid(),
  }),
})
```
