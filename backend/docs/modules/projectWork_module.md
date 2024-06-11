# ProjectWork Module

`/api/v1/project-work`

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
    roleId: string
}
```

## Update work

**Endpoint:** `PUT /`

**Response:**

- 200 OK
- 402 Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
    sent: boolean,
    startTime: date,
    endTime: date,
    roleId: string,
    workDescription: string,
    remoteWork: boolean,

```

## Get project work

**Endpoint:** `GET /`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  id: string
}
```

## Get project work for week

**Endpoint:** `GET /week/`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  week: int
}
```

## Get project work for course

**Endpoint:** `GET /course/`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  courseId: string
}
```

## Get project work for project

**Endpoint:** `GET /project/`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  project: string
}
```

## Delete project work

**Endpoint:** `Delete /`

**Path Parameters:**

- `userId`: The unique identifier of t

**Body:**

```typescript
{
  id: string
}
```

## Get week onsite or offsite

**Endpoint:** On-site: `GET /week/on` Off-site: `GET /week/off`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  weekId: string
}
```

## Get project onsite or offsite

**Endpoint:** On-site: `GET /project/on`
Off-site: `GET /project/off`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  project: string
}
```

## Get course onsite or offsite

**Endpoint:** On-site: `GET /course/on`
Off-site: `GET /course/off`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  course: string
}
```
