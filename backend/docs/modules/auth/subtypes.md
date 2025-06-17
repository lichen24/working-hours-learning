# Auth Subtypes

All the subtypes of the [Auth module](module.md).

## UserOnUserSimple

```ts
interface UserOnUserSimple {
  id: string
  firstName: string
  lastName: string
  studentProfile: StudentProfileOnUserSimple | null
}
```

- studentProfile: [StudentProfileOnUserSimple](#StudentProfileOnUserSimple)

## StudentProfileOnUserSimple

```ts
interface StudentProfileOnUserSimple {
  graduationDate: Date | null
  enrollmentYear: number
  studyTrack: {
    fullName: string
  } | null
  competenceTrack: {
    fullName: string
  } | null
}
```
