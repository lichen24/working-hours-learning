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

```
    sent,
    startTime,
    endTime,
    role,
    workDescription,
    remoteWork,

```

## Get project work

**Endpoint:** `GET /:id`

```typescript
{
  id
}
```

## Get project work for week

**Endpoint:** `GET /week/:id`

## Get project work for course

**Endpoint:** `GET /course/:id`
