# Project Week

`/api/v1/project-week`

## Get project week

**EndPoint** `GET /`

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

## Delete week

**EndPoint** `DELETE /`

Description: Week deleted by week number.

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)
  **Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  weekId: string
}
```

## Create Week

**EndPoint** `POST /`

**Path Parameters:**

- `userId`: The unique identifier of the user (UUID)

**Responses:**

- 400 Bad Request
- 404 Not Found
- 200 OK

**Body:**

```typescript
{
  courseId: string,
  projectId: string
}
```

## Update weeks Admin To verify

**EndPoint** `PUT /`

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

**EndPoint** `PUT /sent`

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
