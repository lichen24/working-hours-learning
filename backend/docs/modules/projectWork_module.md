# ProjectWork Module

`/api/v1/projectWork`

## Create project work

**Endpoint:** `POST /`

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
