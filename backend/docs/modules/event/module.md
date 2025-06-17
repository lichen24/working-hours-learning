# Event Module

`/api/v1/event`

## Fetch all events

### Endpoint

`GET` `/`

### Response

#### Possible Status Codes:

- 200 **OK**
- 404 **Not Found**
  - No events found
- 500 **Internal Server Error**

#### Response Body:

`Event[]`

```ts
interface Event {
  id: string
  title: string
  description: string
  eventTypeId: string
  location: string | null
  startDate: Date
  endDate: Date | null
  createdAt: Date
  updatedAt: Date
}
```

## Fetch all event types

### Endpoint

`GET` `/event-types`

### Response

#### Possible Status Codes:

- 200 **OK**
- 404 **Not Found**
  - No events types found
- 500 **Internal Server Error**

#### Response Body:

`EventType[]`

```ts
interface EventType {
  id: string
  name: string
  image: string | null
}
```

## Create a new event

### Endpoint

`POST` `/`

### Permissions

- Some and up

### Validator

- [createEventValidator](validators.md#createEventValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

## Create a new event type

### Endpoint

`POST` `/event-type`

### Permissions

- Some and up

### Validator

- [createEventTypeValidator](validators.md#createEventTypeValidator)

### Response

#### Possible Status Codes:

- 201 **Created**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 409 **Conflict**
  - Event type's name already in use
- 500 **Internal Server Error**

## Update an event by ID

### Endpoint

`PUT` `/:eventId`

### Path Parameters

- `:eventId` - the UUID of an event

### Permissions

- Some and up

### Validator

- [updateEventValidator](validators.md#updateEventValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Event not found
- 500 **Internal Server Error**

## Delete an event by ID

### Endpoint

`DELETE` `/:eventId`

### Path Parameters

- `:eventId` - the UUID of an event

### Permissions

- Some and up

### Validator

- [deleteEventValidator](validators.md#deleteEventValidator)

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Request validation failed
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - Event not found
- 500 **Internal Server Error**
