# Auth Module

`/api/v1/auth`

## Verify token

### Endpoint

`GET` `/heartbeat`

### Permissions

- Authenticated user

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 404 **Not Found**
  - User not found
- 500 **Internal Server Error**

#### Response Body:

`UserSimple`

```ts
interface UserSimple {
  id: string
  username: string
  privilege: Privilege
  lastLogin: Date
  user: UserOnUserSimple | null
}
```

- user: [UserOnUserSimple](subtypes.md#UserOnUserSimple)

## Refresh token

### Endpoint

`GET` `/refresh-token`

### Response

#### Possible Status Codes:

- 200 **OK**
- 404 **Not Found**
  - Refresh token not found
- 500 **Internal Server Error**

#### Response Body:

```ts
{
  expiresIn: number
}
```

## Login

### Endpoint

`POST` `/login`

### Response

#### Possible Status Codes:

- 204 **No Content**
- 400 **Bad Request**
  - Email and password are required
- 401 **Unauthorized**
  - Invalid credentials
- 403 **Forbidden**
  - Email not confirmed
- 404 **Not Found**
  - Invalid credentials
- 500 **Internal Server Error**
  - Failed to create refresh token

## Logout

### Endpoint

`DELETE` `/logout`

### Response

#### Possible Status Codes:

- 204 **No Content**
- 500 **Internal Server Error**
