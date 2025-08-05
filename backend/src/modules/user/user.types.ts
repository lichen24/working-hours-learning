export type ChangePassword = {
  OldPassword: string | undefined
  NewPassword: string | undefined
  email: string | undefined
}

export type UpdateUserInput = {
  email?: string
  id?: string
  studyTrack?: string
  OldPassword?: string
  NewPassword?: string
  firstName?: string
  lastName?: string
  bio?: string
  isAvailable?: boolean
}
