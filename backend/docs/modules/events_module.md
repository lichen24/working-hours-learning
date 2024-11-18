# Event module

By default user needs to be logged in to access anything other than `Login`, `Register` and `Forgot password`.

`/api/v1/events`

## List all events

**Endpoint:** `GET /`

**Description:** Get a list of all existing events

**Body response:**

```typescript
const body: Event[]

interface Event {
  id: string
  title: string
  description: string
  type: EventType[]
  location: string
  startDate: Date
  endDate: Date
  createdAt: Date
  updatedAt: Date
}
```

```typescript
enum EventTypes {
  Bread_AND_GAMES = "BREAD_AND_GAMES",
  GUEST_LECTURE = "GUEST_LECTURE",
  TECH_CLUB = "TECH_CLUB",
  WORKSHOP = "WORKSHOP",
}
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - No events found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Create a new event

**Endpoint:** `POST /`

**Permissions:** SoMe, Admin, Teacher, SuperAdmin

**Description:** Creates a new event

**Zod schema:**

```typescript
const createEventValidator = z.object({
  body: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum([
      EventType.BREAD_AND_GAMES,
      EventType.GUEST_LECTURE,
      EventType.TECH_CLUB,
      EventType.WORKSHOP,
    ]),

    location: z.string(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime().optional(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
  - Not logged in
- 201 Created

## Update an event

**Endpoint:** `PUT /:eventId`

**Path Parameters:**

- `eventId`: Unique identifier for an event

**Permissions**: SoMe, Admin, Teacher, SuperAdmin

**Description:** Updates an event by event ID

**Zod schema:**

```typescript
const updateEventValidator = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    type: z
      .enum([
        EventType.BREAD_AND_GAMES,
        EventType.GUEST_LECTURE,
        EventType.TECH_CLUB,
        EventType.WORKSHOP,
      ])
      .optional(),

    location: z.string().optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
  }),
  params: z.object({
    eventId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Event with that ID not found
- 401 Unauthorized
  - Not logged in
- 200 OK

## Delete an event

**Endpoint:** `DELETE /:eventId`

**Path parameters:**

- `eventId`: Unique identifier for an event

**Permissions**: SoMe, Admin, Teacher, SuperAdmin

**Description:** Delete an existing event by event ID

**Zod schema:**

```typescript
const deleteEventValidator = z.object({
  params: z.object({
    eventId: z.string(),
  }),
})
```

**Response:**

- 500 Internal Server Error
- 404 Not Found
  - Event with that ID not found
- 401 Unauthorized
  - Not logged in
- 200 OK
