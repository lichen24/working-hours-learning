# Reservable Module

`/api/v1/varausapp/reservable`

## Fetch all reservables

### Endpoint

`GET` `/all`

### Query Parameters

**Optional:**

- type: [ReservableType](enums.md#ReservableType)

### Validator

- [getAllReservableValidator](validators.md#getAllReservableValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 500 **Internal Server Error**

#### Response Body:

`Reservable[]`

```ts
interface Reservable {
  id: string
  createdAt: Date
  updatedAt: Date
  name: string
  type: ReservableType
  location: string
  isEnabled: boolean
}
```

- type: [ReservableType](enums.md#ReservableType)

## Fetch a reservable by ID

### Endpoint

`GET` `/:reservableId`

### Path Parameters

- `:reservableId` - the UUID of a reservable

### Validator

- [getReservableValidator](validators.md#getReservableValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 404 **Not Found**
  - Reservable not found
- 500 **Internal Server Error**

#### Response Body:

`Reservable`

```ts
interface Reservable {
  id: string
  createdAt: Date
  updatedAt: Date
  name: string
  type: ReservableType
  location: string
  isEnabled: boolean
}
```

- type: [ReservableType](enums.md#ReservableType)

## Create a new reservable

### Endpoint

`POST` `/`

### Permissions

- Admin or up

### Validator

- [createReservableValidator](validators.md#createReservableValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 409 **Conflict**
  - Reservable's name already in use
- 500 **Internal Server Error**

## Update a reservable by ID

### Endpoint

`PUT` `/:reservableId`

### Path Parameters

- `:reservableId` - the UUID of a reservable

### Permissions

- Admin or up

### Validator

- [getReservableValidator](validators.md#getReservableValidator)

### Response

#### Possible Status Codes:

- 200 **OK**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Reservable not found
- 500 **Internal Server Error**

#### Response Body:

`Reservable`

```ts
interface Reservable {
  id: string
  createdAt: Date
  updatedAt: Date
  name: string
  type: ReservableType
  location: string
  isEnabled: boolean
}
```

- type: [ReservableType](enums.md#ReservableType)

## Delete a reservable by ID

### Endpoint

`METHOD` `/:reservableId`

### Path Parameters

- `:reservableId` - the UUID of a reservable

### Permissions

- Admin or up

### Validator

- [getReservableValidator](validators.md#getReservableValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Reservable not found
- 500 **Internal Server Error**
