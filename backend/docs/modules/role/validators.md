# Role Validators

All the validators of the [Role module](module.md).

## getRoleValidator

```ts
const getRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})
```

## createRoleValidator

```ts
const createRoleValidator = z.object({
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.RoleType),
  }),
})
```

## updateRoleValidator

```ts
const updateRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.RoleType),
  }),
})
```

## addRoleOnUserValidator

```ts
const addRoleOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
    isInterested: z.boolean(),
  }),
})
```

## removeRoleOnUserValidator

```ts
const removeRoleOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
  }),
})
```

## deleteRoleValidator

```ts
const deleteRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})
```
