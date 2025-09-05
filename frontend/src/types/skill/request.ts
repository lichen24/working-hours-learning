import { SkillType } from "./enums"

export interface SkillCreatePayload {
  name: string
  type: SkillType
}

export interface SkillUpdateRolePayload {
  roleId: string
}

export interface SkillUpdateProjectPayload {
  projectId: string
}

export interface SkillUpdatePayload {
  name: string
  type: SkillType
}

export interface SkillUpdateUserPayload {
  skillId: string
  wantToLearn: boolean
}

export interface SkillUpdateManyUserPayload {
  skills: SkillUpdateUserPayload[]
}

export interface SkillDeleteRolePayload {
  roleId: string
}

export interface SkillDeleteProjectPayload {
  projectId: string
}

export interface SkillDeleteUserPayload {
  skillId: string
}

export interface SkillDeleteManyUserPayload {
  data: { userId: string; skillId: string }[]
}
