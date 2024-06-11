# Project Module

`/api/v1/varausapp/booking`

## List all bookings

**Endpoint:** `GET /all?type={ReservableType}`

**Description:** Retrieves a list of all bookings (computers, items, meeting spaces).

**Response:**

- 500 Internal Server Error
- 200 OK

**Response Body:**

```typescript
// Response will be an array
const body: Booking[]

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
  reservable: Reservable
}
```

**Example Response:**

```json
[
  {
    "id": "052cb4e7-eb1a-48cc-9063-36fec8e5d691",
    "name": "Computer 17",
    "location": "Computer 17",
    "type": "Computer",
    "isEnabled": true,
    "createdAt": "2024-05-24T09:23:57.494Z",
    "updatedAt": "2024-05-24T09:23:57.494Z"
  },
  {
    "id": "0754efcf-9de8-4d33-93f5-868febe79a4c",
    "name": "Computer 1",
    "location": "Computer 1",
    "type": "Computer",
    "isEnabled": true,
    "createdAt": "2024-05-24T09:23:57.494Z",
    "updatedAt": "2024-05-24T09:23:57.494Z"
  }
]
```

## Get by reservable Id

**Endpoint:** `GET /by-reservable/:reservableId`

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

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
  reservable: Reservable
}

interface Reservable {
  id: string
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
  createdAt: Date
  updatedAt: Date
}

enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Response:**

- 500 Internal Server Error
- 200 OK
  - Response will always return an array, **expect** when an error occurs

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
  reservable: Reservable
}

interface Reservable {
  id: string
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
  createdAt: Date
  updatedAt: Date
}

enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Response:**

- 500 Internal Server Error
- 200 OK
  - Array of Bookings

## Get by booking id

**Endpoint:** `GET /by-booking/:bookingId`

**Path Parameters:**

- `bookingId`: The unique identifier of a booking (UUID)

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
  reservable: Reservable
}

interface Reservable {
  id: string
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
  createdAt: Date
  updatedAt: Date
}

enum ReservableType {
  Computer = "Computer",
  Item = "Item",
  MeetingSpace = "MeetingSpace",
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

## Create a new booking

**Endpoint:** `GET /:reservableId`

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
const body = z.object({
  date: z.string().datetime(),
  startTime: z.number().min(0).max(23),
  endTime: z.number().min(0).max(23),
})
```

**Response:**

- 500 Internal Server Error
- 200 OK

## Delete a booking

**Endpoint:** `GET /:bookingId`

**Path Parameters:**

- `bookingId`: The unique identifier of a booking (UUID)

**Response:**

- 500 Internal Server Error
- 200 OK
