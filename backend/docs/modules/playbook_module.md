# Playbook Module

`/api/v1/playbook`

## List all playbooks

**Endpoint:** `GET /`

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
{
  "id": "1",
  "semester": "SUMMER",
  "isIntern": true,
  "accepted": true,
  "courseId": "1",
  "studentId": "89b6f3e7-a9c2-48e2-b0d8-97df3191efe3",
  "createdAt": "2024-05-23T06:36:19.935Z"
}
```

## Create playbook

**Endpoint:** `POST /`

**Body:**

```typescript
{
    accepted: boolean
}
```
**Requirements:**

- Must be logged in
- The student that has logged in must be on a course
- Student doesn't have existing playbooks 
- Playbook must be filled (accepted must be true)

**Response:**

- 500 Internal Server Error
- 400 Bad Request
  - Playbook hasn't been filled(accepted)
- 201 Created
- 200 OK
