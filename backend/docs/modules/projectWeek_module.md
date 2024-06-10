# Project Week

`/api/v1/projectweek`

## Get weeks

**EndPoint** `GET /:userId`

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

**EndPoint** `POST /:userId`

Description: Week number is automatically given by the api.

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
  projectId: string
}
```

## Update weeks Admin To verify

**EndPoint** `PUT /:userId`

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

## Update weeks sends all work done that week

**EndPoint** `PUT /:userId/sent`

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

## Delete week

Description need handling to also remove works under

**EndPoint** `DELETE /:userId`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID) - Making sure that its user or admin removing

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  weekId: string //unique identifier
}
```
