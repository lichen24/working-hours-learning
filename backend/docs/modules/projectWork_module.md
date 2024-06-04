# ProjectWork Module

`/api/v1/projectWork`

## Create project work

**Endpoint:** `POST /:id`

**Response:**

- 200 OK
- 400 Error

**Body:**

```typescript
{
    weekId: string,
    courseId: string,
    projectId: string,
    remoteWork: boolean,
    workDescription: string,
    startTime: Date,
    endTime: Date,
    role: enum,
}
```

```typescript
enum roles {
    DEVELOPER: "DEVELOPER";
    STAFF: "STAFF";
    QA: "QA";
    SOME: "SOME";
    PROJECTMANAGER: "PROJECTMANAGER";
    DESIGNER: "DESIGNER";
}
```

## Sent projectwork for review or update

**Endpoint:** `PUT /:id`

**Response:**

- 200 OK
- 402 Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
    sent: string,
    startTime: date,
    endTime: date,
    role: enum,
    workDescription: string,
    remoteWork: boolean,

```

```typescript
enum roles {
    DEVELOPER: "DEVELOPER";
    STAFF: "STAFF";
    QA: "QA";
    SOME: "SOME";
    PROJECTMANAGER: "PROJECTMANAGER";
    DESIGNER: "DESIGNER";
}
```

## Get project work

**Endpoint:** `GET /:id`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  id: String
}
```

## Get project work for week

**Endpoint:** `GET /week/:id`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  week: int
}
```

## Get project work for course

**Endpoint:** `GET /course/:id`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  courseId: String
}
```

## Delete project work

**Endpoint:** `Delete /:id `

**Path Parameters:**

- `userId`: The unique identifier of t

**Body:**

```typescript
{
  id: string
}
```
