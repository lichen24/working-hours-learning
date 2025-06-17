# Booking Module

`/api/v1/varausapp/booking`

## Fetch all bookings

### Endpoint

`GET` `/all`

### Permissions

- Authenticated user

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Booking[]`

```ts
interface Booking {
  id: string
  userId: string
  reservableId: number
  date: Date
  startTime: number
  endTime: number
  updatedAt: Date
  createdAt: Date
  user: {
    id: string
    firstName: string
    lastName: string
  }
  reservable: {
    id: string
    createdAt: Date
    updatedAt: Date
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
  }
}
```

- type: [ReservableType](../reservable/enums.md#ReservableType)

## Fetch a booking by ID

### Endpoint

`GET` `/by-booking/:bookingId`

### Path Parameters

- `:bookingId` - the UUID of a booking

### Permissions

- Authenticated user

### Validator

- [getBookingByIdValidator](validators.md#getBookingByIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Booking not found
- 500 **Internal Server Error**

#### Response Body:

`Booking`

```ts
interface Booking {
  id: string
  userId: string
  reservableId: number
  date: Date
  startTime: number
  endTime: number
  updatedAt: Date
  createdAt: Date
  user: {
    id: string
    firstName: string
    lastName: string
  }
  reservable: {
    id: string
    createdAt: Date
    updatedAt: Date
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
  }
}
```

- type: [ReservableType](../reservable/enums.md#ReservableType)

## Fetch all bookings for a reservable item

### Endpoint

`GET` `/by-reservable/:reservableId`

### Path Parameters

- `:reservableId` - the UUID of a reservable

### Permissions

- Authenticated user

### Validator

- [getBookingsByReservableIdValidator](validators.md#getBookingsByReservableIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Booking[]`

```ts
interface Booking {
  id: string
  userId: string
  reservableId: number
  date: Date
  startTime: number
  endTime: number
  updatedAt: Date
  createdAt: Date
  user: {
    id: string
    firstName: string
    lastName: string
  }
  reservable: {
    id: string
    createdAt: Date
    updatedAt: Date
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
  }
}
```

- type: [ReservableType](../reservable/enums.md#ReservableType)

## Fetch all bookings by user ID

### Endpoint

`GET` `/by-user/:userId`

### Path Parameters

- `:userId` - the UUID of a user

### Permissions

- Authenticated user

### Validator

- [getBookingsByUserIdValidator](validators.md#getBookingsByUserIdValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Booking[]`

```ts
interface Booking {
  id: string
  userId: string
  reservableId: number
  date: Date
  startTime: number
  endTime: number
  updatedAt: Date
  createdAt: Date
  user: {
    id: string
    firstName: string
    lastName: string
  }
  reservable: {
    id: string
    createdAt: Date
    updatedAt: Date
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
  }
}
```

- type: [ReservableType](../reservable/enums.md#ReservableType)

## Create a new booking

### Endpoint

`POST` `/:reservableId`

### Path Parameters

- `:reservableId` - the UUID of a reservable

### Permissions

- Authenticated user

### Validator

- [createBookingValidator](validators.md#createBookingValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
  - Reservable cannot be reserved
  - Cannot reserve anything past two weeks
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Reservable not found
- 409 **Conflict**
  - Reservation overlaps with an existing reservation
- 500 **Internal Server Error**

#### Response Body:

`Booking`

```ts
interface Booking {
  id: string
  userId: string
  reservableId: number
  date: Date
  startTime: number
  endTime: number
  updatedAt: Date
  createdAt: Date
  user: {
    id: string
    firstName: string
    lastName: string
  }
  reservable: {
    id: string
    createdAt: Date
    updatedAt: Date
    name: string
    location: string
    type: ReservableType
    isEnabled: boolean
  }
}
```

- type: [ReservableType](../reservable/enums.md#ReservableType)

## Delete a booking by ID

### Endpoint

`DELETE` `/:bookingId`

### Path Parameters

- `:bookingId` - the UUID of a booking

### Permissions

- Authenticated user

### Validator

- [deleteBookingValidator](validators.md#deleteBookingValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 403 **Forbidden**
  - Insufficient permissions
- 404 **Not Found**
  - Booking not found
- 500 **Internal Server Error**
