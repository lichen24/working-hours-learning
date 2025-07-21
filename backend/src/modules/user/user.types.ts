export type ChangePassword = {
  OldPassword: string | undefined
  NewPassword: string | undefined
  email: string | undefined
}

export type UpdateUserInput = {
  email?: string
  OldPassword?: string
  NewPassword?: string
  firstName?: string
  lastName?: string
  bio?: string
  isAvailable?: boolean
}
