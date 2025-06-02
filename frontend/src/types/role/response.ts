import { RoleType } from "./enums"

export interface SkillOnRole {
  id: string
  name: string
}

export interface Role {
  id: string
  name: string
  type: RoleType
  skills: SkillOnRole[]
}
