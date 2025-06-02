# Project Subtypes

All the subtypes of the [Project module](module.md).

## LanguageOnProject

```ts
interface LanguageOnProject {
  name: string
  lang: string
}
```

## ProjectMemberOnProject

```ts
interface ProjectMemberOnProject {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: string[]
  status: ProjectMemberStatus
  joinedAt: Date
  leftAt: Date | null
}
```

- status: [ProjectMemberStatus](#ProjectMemberStatus)

## OpenPositionOnProject

```ts
interface OpenPositionOnProject {
  id: string
  role: string
  skills: string[]
  count: number
}
```

## PhaseOnProject

```ts
interface PhaseOnProject {
  id: string
  phase: number
  startDate: Date
  endDate: Date
  projectId: number
  projectMembers: ProjectMemberOnPhase[]
}
```

- projectMembers: [ProjectMemberOnPhase](#ProjectMemberOnPhase)

## ProjectMemberOnPhase

```ts
interface ProjectMemberOnPhase {
  joinedAt: Date
  leftAt: Date | null
  user: UserOnProjectMember
  roles: RoleOnPhase[]
}
```

- user: [UserOnProjectMember](#UserOnProjectMember)
- roles: [RoleOnPhase](#RoleOnPhase)

## UserOnProjectMember

```ts
interface UserOnProjectMember {
  id: string
  firstName: string
  lastName: string
  account: {
    username: string
  }
}
```

## RoleOnPhase

```ts
interface RoleOnPhase {
  role: { name: string }
}
```

## LanguageOnProjectHistory

```ts
interface LanguageOnProjectHistory {
  name: string
  lang: string
}
```

## ProjectMember

```ts
interface ProjectMember {
  userId: string
  firstName: string
  lastName: string
  email: string
  roles: string[]
  status: ProjectMemberStatus
  joinedAt: Date
  leftAt: Date | null
}
```

- status: [ProjectMemberStatus](enums.md#ProjectMemberStatus)
