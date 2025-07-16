# Staff Module

`/api/v1/staff`

## Fetch all current staff

### Endpoint

`GET` `/`

### Permissions

- Authenticated user

### Response

#### Possible Status Codes:

- 200 **OK**
- 401 **Unauthorized**
  - Invalid token
  - Not logged in
- 500 **Internal Server Error**

#### Response Body:

`Staff[]`

```ts
interface Staff {
  [StaffRole.ADMIN]: {
    jobTitle: string
    user: StaffProfile
  }[]
  [StaffRole.DESIGNER]: {
    user: StaffProfile
  }[]
  [StaffRole.DEVELOPER]: {
    user: StaffProfile
  }[]
  [StaffRole.MENTOR]: {
    user: StaffProfile
  }[]
  [StaffRole.SM]: {
    user: StaffProfile
  }[]
  [StaffRole.TEACHER]: {
    privilege: Privilege
    lastLogin: Date
    user: StaffProfile | null
  }[]
  [StaffRole.QA]: {
    privilege: Privilege
    lastLogin: Date
    user: StaffProfile | null
  }[]
  [StaffRole.SOME]: {
    privilege: Privilege
    lastLogin: Date
    user: StaffProfile | null
  }[]
}
```

- [StaffRole](enums.md#StaffRole)
- privilege: [Privilege](../user/enums.md#Privilege)
- user: [StaffProfile](subtypes.md#StaffProfile)
