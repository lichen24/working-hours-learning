# Skill Validators

All the validators of the [Skill module](module.md).

## getSkillByIdValidator

```ts
const getSkillByIdValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
})
```

## createSkillValidator

```ts
const createSkillValidator = z.object({
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.SkillType),
  }),
})
```

## addSkillOnRoleValidator

```ts
const addSkillOnRoleValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    roleId: z.string(),
  }),
})
```

## updateSkillValidator

```ts
const updateSkillValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.SkillType),
  }),
})
```

## addSkillOnProjectValidator

```ts
const addSkillOnProjectValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    projectId: z.string(),
  }),
})
```

## addSkillOnUserValidator

```ts
const addSkillOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skillId: z.string(),
    wantToLearn: z.boolean(),
  }),
})
```

## removeSkillOnRoleValidator

```ts
const removeSkillOnRoleValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    roleId: z.string(),
  }),
})
```

## removeSkillOnProjectValidator

```ts
const removeSkillOnProjectValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    projectId: z.string(),
  }),
})
```

## removeSkillOnUserValidator

```ts
const removeSkillOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skillId: z.string(),
  }),
})
```
