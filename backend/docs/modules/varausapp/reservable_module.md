# Project Module

`/api/v1/varausapp/reservable`

## List all reservable's

**Endpoint:** `GET /all`

**Description:** Retrieves a list of all reservables (computers, items, meeting spaces).

**Query Parameters:**

- `type`: You can specify the type of reservable: "Computer", "Item", "MeetingSpace"

**Response:**

- 500 Internal Server Error
- 200 OK

**Example Response:**

- Response will always return an array, **expect** when an error occurs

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

## Get Reservable by ID

**Endpoint:** `GET /:reservableId`

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

**Example Response:**

```typescript
interface Reservable {
  id: string,
  name: string,
  location: string,
  type: ReservableType,
  isEnabled: boolean,
  createdAt: Date
  updatedAt: Date
}

enum ReservableType {
    Computer = "Computer",
    Item = "Item",
    MeetingSpace = "MeetingSpace",
}
```

## Add New Reservable

**Endpoint:** `POST /`

**Body:**

```typescript
{
    name: z.string().min(1).max(20),
    location: z.string().min(1).max(30),
    type: z.enum([
      ReservableType.Computer,
      ReservableType.MeetingSpace,
      ReservableType.Item,
    ]),
    isEnabled: z.boolean().optional(),
}

enum ReservableType {
    Computer = "Computer",
    Item = "Item",
    MeetingSpace = "MeetingSpace",
}
```

**Response:**

- 500 Internal Server Error
- 403 Forbidden
  - You do not have the permission to create projects
- 400 Bad Request
- 404 Not Found
- 200 OK

## Update Reservable

**Endpoint:** `PUT /:reservableId`


**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)


**Body:**

```typescript
{
    name: z.string().min(1).max(20).optional(),
    location: z.string().min(1).max(30).optional(),
    type: z.enum([
      ReservableType.Computer,
      ReservableType.MeetingSpace,
      ReservableType.Item,
    ]).optional(),
    isEnabled: z.boolean().optional(),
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


## Delete Reservable

**Endpoint:** `POST /:reservableId`

**Path Parameters:**

- `reservableId`: The unique identifier of a reservable (UUID)

**Response:**

- 500 Internal Server Error
- 200 OK
