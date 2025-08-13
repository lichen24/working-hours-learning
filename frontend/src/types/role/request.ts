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

export interface RoleDeleteUserPayload {
  role: string
}

export interface RoleDeletePayload {
  roleId: string
}
