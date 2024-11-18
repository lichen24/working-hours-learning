# Reservable module

`/api/v1/varausapp/reservable`

## List all reservables

**Endpoint:** `GET /all`

**Description:** Retrieves a list of all reservables (computers, items, meeting spaces).

**Body Response:**

```typescript
// Response will be an array
const body: Reservable[]

interface Reservable {
  id: string
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean

  createdAt: string // ISO date as string
  updatedAt: string // ISO date as string
}
```

```typescript
enum ReservableType {
  Computer = "Computer"
  Item = "Item"
  MeetingSpace = "MeetingSpace"
}
```

**Zod Schema:**

```typescript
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

**Response:**

- 500 Internal Server Error
- 200 OK

## Get reservable by ID

**Endpoint:** `GET /:reservableId`

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Example Response:**

```typescript
interface Reservable {
  id: string
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
  createdAt: Date
  updatedAt: Date
}
```

```typescript
enum ReservableType {
  Computer = 'Computer',
  Item = 'Item',
  MeetingSpace = 'MeetingSpace',
}
```

**Zod Schema:**

```typescript
const getReservableValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Reservable with that ID not found
- 400 Bad Request
  - Request validation failed
- 200 OK

## Add new reservable

**Endpoint:** `POST /`

**Permissions:** Admin and up

**Body:**

```typescript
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
  Computer = 'Computer',
  Item = 'Item',
  MeetingSpace = 'MeetingSpace',
}
```

**Zod Schema:**

```typescript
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

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - You do not have the permission to create reservable
- 400 Bad Request
  - There is a reservable with that name already
  - Request validation failed
- 200 OK

## Update reservable

**Endpoint:** `PUT /:reservableId`

**Permissions:** Admin and up

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Body:**

```typescript
interface ReservableUpdate {
  name: string
  location: string
  type: ReservableType
  isEnabled: boolean
}

enum ReservableType {
  Computer = 'Computer',
  Item = 'Item',
  MeetingSpace = 'MeetingSpace',
}
```

**Zod Schema:**

```typescript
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

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Reservable with that ID not found
- 403 Forbidden
  - You do not have the permission to update reservables
- 400 Bad Request
  - Request validation failed
- 200 OK

## Delete reservable

**Endpoint:** `POST /:reservableId`

**Permissions:** Admin and up

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - You do not have the permission to create projects
- 400 Bad Request
  - Request validation failed
- 404 Not Found
  - Reservable with that ID not found
- 200 OK

**Zod Schema:**

```typescript
const getReservableValidator = z.object({
  params: z.object({
    reservableId: z.string().uuid(),
  }),
})
```
