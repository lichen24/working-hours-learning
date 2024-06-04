# Project Week

`/api/v1/projectweek`

## Get weeks

_EndPoint_ `GET /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)
  **Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  weekId: string //weekId is this tables unique
}
```

## Create week

_EndPoint_ `POST /:userId`

Description: Week number is automaticly given by the api.

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)
  **Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  isIntern: boolean
  courseId: string
}
```

## Update weeks Admin To verify

_EndPoint_ `PUT /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID) user also must be at least admin

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  sent: boolean
  accepted: boolean
  weekId: string //unique identifier
  adminsComment: string
}
```

## Update weeks Sents all work done that week

_EndPoint_ `PUT /:userId/sent`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  sent: boolean
  weekId: string //unique identifier
}
```

## Delete weeks
