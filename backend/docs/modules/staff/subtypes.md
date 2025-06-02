# Staff Subtypes

All the subtypes of the [Staff module](module.md).

## StaffProfile

```ts
interface StaffProfile {
  id: string
  account: {
    username: string
  }
  firstName: string
  lastName: string
  discordUsername: string | null
  linkedInLink: string | null
}
```
