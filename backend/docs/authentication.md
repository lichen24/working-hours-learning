# Authentication

`/api/v1/auth`

## Logging In

**Endpoint:** `POST /login`

**Body:**
```typescript
{
    email: string
    password: string
}
```

**Response:**

- 401 Unauthorized
    - Invalid credentials
- 403 Forbidden
    - Email not confirmed
- 404 Not Found
    - Invalid credentials
- 200 OK
    - Sets the `auth-token` cookie that is valid for 2 hours


## Heartbeat
The "heartbeat" can be used to verify the user token, and fetch the userId if nessecery.  
If you need to fetch any user data please check out [the user module](./user_module.md) documentation.

**Endpoint:** `GET /`

**Response:**

- 401 Unauthorized
    - Not logged in
    - Invalid token
- 200 OK
```typescript
{
    userId: string (uuid)
}
```
