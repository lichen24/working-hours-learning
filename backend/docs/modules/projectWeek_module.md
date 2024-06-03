# Project Week

`/api/v1/projectweek`

## Get weeks

_EndPoint_ `GET /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID) user also must be at least admin

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

## Create week

_EndPoint_ `POST /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID) user also must be at least admin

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

## Update weeks Sents all work done that week

_EndPoint_ `PUT /:userId/sent`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID) user also must be at least admin

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

## Delete weeks
