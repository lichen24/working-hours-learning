# User Subtypes

All the subtypes of the [User module](module.md).

## RoleOnUser

```ts
interface RoleOnUser {
  id: string
  name: string
  isInterested: boolean
}
```

## SkillOnUser

```ts
interface SkillOnUser {
  id: string
  name: string
  wantToLearn: boolean
}
```

## StudentProfileOnUser

```ts
interface StudentProfileOnUser {
  hasGraduated: Date | null
  enrollmentYear: number
  studyTrack: string
  competenceTrack: string
}
```

## StudentProfileOnUserSimple

```ts
interface StudentProfileOnUserSimple {
  graduationDate: Date | null
  enrollmentYear: number
  studyTrack?: string
  competenceTrack?: string
}
```

## StudentCourseOnUser

```ts
interface StudentCourseOnUser {
  course: {
    name: string
  }
}
```

## StudentProfileOnUserStudent

```ts
interface StudentProfileOnUserStudent {
  studyTrack: {
    fullName: string
  } | null
  graduationDate: Date | null
}
```

## UserOnStudent

```ts
interface UserOnStudent {
  id: string
  firstName: string
  lastName: string
  isAvailable: boolean
  coursesOnStudent: StudentCourseOnUser[]
  studentProfile: StudentProfileOnUserStudent | null
}
```

- coursesOnStudent: [StudentCourseOnUser](subtypes.md#StudentCourseOnUser)
- studentProfile: [StudentProfileOnUserStudent](subtypes.md#StudentProfileOnUserStudent)

## Student

```ts
interface Student {
  id: string
  username: string
  user: UserOnStudent | null
}
```

- user: [UserOnStudent](subtypes.md#UserOnStudent)

## ExtendedApplicant

```ts
interface ExtendedApplicant extends UserOnStudent {
  course: string
  primary: string
  secondary: string
  tertiary: string
  project1: string
  project2: string
  project3: string
  notes?: string
  appliedAt?: Date
}
```
