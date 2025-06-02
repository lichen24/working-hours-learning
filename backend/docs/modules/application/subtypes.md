# Application Subtypes

All the subtypes of the [Application module](module.md).

## ApplicantOnApplication

```ts
interface ApplicantOnApplication {
  id: string
  firstName: string
  lastName: string
  bio: string | null
  account: {
    username: string
  }
}
```

## ProjectOnApplication

```ts
interface ProjectOnApplication {
  id: string
  name: string
}
```

## RoleOnApplication

```ts
interface RoleOnApplication {
  id: string
  name: string
  type: RoleType
}
```

- type: [RoleType](../role/enums.md#RoleType)
