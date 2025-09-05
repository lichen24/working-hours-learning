export interface RoleCreatePayload {
  name: string
  type: string
}

export interface RoleUpdatePayload {
  name: string
  type: string
}

export interface RoleUpdateUserPayload {
  role: string
  isInterested: boolean
}

export interface RoleUpdateManyUserPayload {
  roles: RoleUpdateUserPayload[]
}

export interface RoleDeleteUserPayload {
  role: string
}

export interface RoleDeleteManyUserPayload {
  data: { userId: string; roleId: string }[]
}

export interface RoleDeletePayload {
  roleId: string
}
