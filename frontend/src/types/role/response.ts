import { Pagination } from "@/types/pagination/response.ts"

export interface SkillOnRole {
  id: string
  name: string
}

export interface Role {
  id: string
  name: string
  type: string
  skills: SkillOnRole[]
}

export interface RoleType {
  name: string
  updatedAt: Date
  createdAt: Date
}

export interface PaginatedRoles extends Pagination<Role> {}
