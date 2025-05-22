import { RoleType } from "./enums"

export interface RoleCreatePayload {
  name: string
  type: RoleType
}

export interface RoleUpdatePayload {
  name: string
  type: RoleType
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
