import { SkillType } from "./enums"
import { Pagination } from "@/types/pagination/response.ts"

export interface Skill {
  type: SkillType
  name: string
  id: string
}

export interface PaginatedSkills extends Pagination<Skill> {}
