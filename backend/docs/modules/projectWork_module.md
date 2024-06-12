# ProjectWork Module

`/api/v1/project-work`

## Create project work

**Endpoint:** `POST /`

**Response:**

- 201 Created
- 409 Conflict
- 500 Internal Server Error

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

**Example:**

```json
{
  "created": {
    "id": "34cc077f-569b-49f8-b883-fd8b44fdd915",
    "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
    "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
    "courseId": "1",
    "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
    "remoteWork": false,
    "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
    "workDescription": "Nukuin",
    "startTime": "2022-01-12T00:00:00.000Z",
    "endTime": "2022-01-12T08:00:00.000Z",
    "adminsComment": null
  }
}
```

## Update work

**Endpoint:** `PUT /`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
    startTime: date, //optional
    endTime: date, //optional
    roleId: string, //optional
    workDescription: string, //optional
    remoteWork: boolean, //optional
    id: string
}
```

**Example:**

```json
{
  "id": "34cc077f-569b-49f8-b883-fd8b44fdd915",
  "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
  "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
  "courseId": "1",
  "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
  "remoteWork": false,
  "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
  "workDescription": "Nukuin",
  "startTime": "2022-01-12T00:00:00.000Z",
  "endTime": "2022-01-12T08:00:00.000Z",
  "adminsComment": null
}
```

## Get project work

**Endpoint:** `GET /`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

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

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  week: int
}
```

**Example:**

```json
{
  "getWeeks": [
    {
      "id": "0a545405-1c35-4816-856f-a6e5d7ed5566",
      "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
      "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
      "courseId": "1",
      "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
      "remoteWork": false,
      "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
      "workDescription": "Nukuin",
      "startTime": "2022-01-12T00:00:00.000Z",
      "endTime": "2022-01-12T08:00:00.000Z",
      "adminsComment": null
    },
    {
      "id": "34cc077f-569b-49f8-b883-fd8b44fdd915",
      "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
      "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
      "courseId": "1",
      "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
      "remoteWork": false,
      "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
      "workDescription": "Nukuin",
      "startTime": "2022-01-12T00:00:00.000Z",
      "endTime": "2022-01-12T08:00:00.000Z",
      "adminsComment": null
    },
    {
      "id": "635d112a-52d8-43d0-acac-8a0619e68ed9",
      "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
      "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
      "courseId": "1",
      "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
      "remoteWork": false,
      "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
      "workDescription": "Nukuin",
      "startTime": "2022-01-12T00:00:00.000Z",
      "endTime": "2022-01-12T08:00:00.000Z",
      "adminsComment": null
    },
    {
      "id": "b89f2f12-b40a-4e66-8df9-e790207765d5",
      "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
      "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
      "courseId": "1",
      "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
      "remoteWork": false,
      "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
      "workDescription": "Nukuin",
      "startTime": "2022-01-12T00:00:00.000Z",
      "endTime": "2022-01-12T08:00:00.000Z",
      "adminsComment": null
    },
    {
      "id": "e43d3c11-6fe3-45a4-b692-de5efa4f7218",
      "projectId": "089c5eed-6c03-49bc-9d01-40c17abb9e36",
      "weekId": "95214502-14f9-4f4b-a8b4-65927f7edaf5",
      "courseId": "1",
      "userId": "42e1eaf8-bc68-4fd9-ad8f-a7ef6e07c4fa",
      "remoteWork": false,
      "roleId": "010af796-e197-4424-aae1-7ab427fc867a",
      "workDescription": "Nukuin",
      "startTime": "2022-01-12T00:00:00.000Z",
      "endTime": "2022-01-12T08:00:00.000Z",
      "adminsComment": null
    }
  ],
  "Hours: ": ["8:0:0", "8:0:0", "8:0:0", "8:0:0", "8:0:0"],
  "Total-hours: ": "40:0:0"
}
```

## Get project work for course

**Endpoint:** `GET /course/`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  courseId: string
}
```

**Example:** refer to the one in week above its mostly same just week changes to course or project

## Get project work for project

**Endpoint:** `GET /project/`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  project: string
}
```

**Example:** refer to the one in week above its mostly same just week changes to course or project

## Delete project work

**Endpoint:** `Delete /`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier

**Body:**

```typescript
{
  id: string
}
```

**Example:** refer to the one in week above its mostly same just week changes to course or project

## Get week onsite or offsite

**Endpoint:** On-site: `GET /week/on` Off-site: `GET /week/off`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  weekId: string
}
```

**Example:** refer to the one in week above its mostly same just week changes to course or project

## Get project onsite or offsite

**Endpoint:** On-site: `GET /project/on`
Off-site: `GET /project/off`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  project: string
}
```

**Example:** refer to the one in week above its mostly same just week changes to course or project

## Get course onsite or offsite

**Endpoint:** On-site: `GET /course/on`
Off-site: `GET /course/off`

**Response:**

- 200 OK
- 404 NOT_FOUND
- 500 Internal Server Error

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
  course: string
}
```

**Example:** refer to the one in week above its mostly same just week changes to course or project
