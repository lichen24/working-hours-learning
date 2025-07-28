import { RoleType } from "./enums"
import { Pagination } from "@/types/pagination/response.ts"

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

export interface PaginatedRoles extends Pagination<Role> {}
