# Student Profile Module (this module needs some reworking)

`/api/v1/user`

## Get student profile

**Endpoint:** `GET /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Response:**

- 500 Internal Server Error
- 200 OK

## Upsert student profile

**Endpoint:** `POST /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Body:**

```typescript
{
    studyTrackId: string
    competenceTrackId: string
    enrollmentYear: number,
}
```

**Response:**

- 500 Internal Server Error
- 200 OK
