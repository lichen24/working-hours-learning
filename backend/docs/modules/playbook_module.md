# Playbook Module

`/api/v1/playbook`

## List all playbooks

**Endpoint:** `GET /`

**Description:** Retrieves list of all playbooks

**Response:**

- 500 Internal Server Error
- 401 Unauthorized
- 200 OK

**Body:**

```typescript
{
    id: string,
    semester: Semester,
    isIntern: boolean,
    accepted: boolean,
    courseId: string,
    studentId: string,
    createdAt: Date,
}
```

```typescript
enum Semester {
    SPRING
    SUMMER
    AUTUMN
}
```

**Requirements**

- Current logged-in user must be admin or super admin

## Get playbook by ID

**Endpoint:** `GET /:id`

**Path Parameters:**

- `id`: The unique identifier of the playbook

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

**Example response:**

```json
[
  {
    "id": "f14d0a26-7bbd-4396-8f11-9b720ec995f4",
    "semester": "SUMMER",
    "isIntern": true,
    "accepted": true,
    "courseId": "a557a7db-aa5d-4971-9930-fdcd417c4726",
    "studentId": "89b6f3e7-a9c2-48e2-b0d8-97df3191efe3",
    "createdAt": "2024-05-23T06:36:19.935Z"
  }
]
```

## Get playbook by student's ID

**Endpoint:** `GET /student/:studentId`

**Path parameters:**

- `studentId`: The unique identifier of the student

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

**Example response:**

```json
[
  {
    "id": "f14d0a26-7bbd-4396-8f11-9b720ec995f4",
    "semester": "SUMMER",
    "isIntern": true,
    "accepted": true,
    "courseId": "a557a7db-aa5d-4971-9930-fdcd417c4726",
    "studentId": "89b6f3e7-a9c2-48e2-b0d8-97df3191efe3",
    "createdAt": "2024-05-23T06:36:19.935Z"
  }
]
```

## Get playbook by course's ID

**Endpoint:** `GET /course/:courseId`

**Path parameters:**

- `courseId`: The unique identifier of the course

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK

**Example response:**

```json
[
  {
    "id": "f14d0a26-7bbd-4396-8f11-9b720ec995f4",
    "semester": "SUMMER",
    "isIntern": true,
    "accepted": true,
    "courseId": "a557a7db-aa5d-4971-9930-fdcd417c4726",
    "studentId": "89b6f3e7-a9c2-48e2-b0d8-97df3191efe3",
    "createdAt": "2024-05-23T06:36:19.935Z"
  }
]
```

## Create playbook

**Endpoint:** `POST /`

**Body:**

```typescript
{
    accepted: boolean
}
```

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Playbook hasn't been filled(accepted)
- 201 Created
- 200 OK

## Delete playbook by ID

**Endpoint:** `DELETE /:id`

**Path parameters:**

- `id`: The unique identifier of the playbook

**Response:**

- 500 Internal Server Error
- 404 Not Found
- 200 OK
