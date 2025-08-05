import { ApplicationPagination } from "@/types/pagination/response"
import { ApplicationPriority, ApplicationStatus, RoleType } from "./enums"

export interface ApplicantOnApplication {
  id: string
  firstName: string
  lastName: string
  bio: string | null
  account: {
    username: string
  }
  skills: SkillsOnApplicant[]
  studentProfile: StudentProfileOnApplicant
}

export interface SkillsOnApplicant {
  skill: SkillOnSkills
}

export interface SkillOnSkills {
  name: string
  id: string
  type: string
}

export interface StudentProfileOnApplicant {
  enrollmentYear: number
  studyTrack: StudyTrackOnStudentProfile
  competenceTrack: CompetenceTrackOnStudentProfile
}

export interface StudyTrackOnStudentProfile {
  fullName: string
  shortName: string
}

export interface CompetenceTrackOnStudentProfile {
  fullName: string
}

export interface ProjectOnApplication {
  id: string
  name: string
}

export interface RoleOnApplication {
  id: string
  name: string
  type: RoleType
}

export interface Application {
  status: ApplicationStatus
  body: string
  priority: ApplicationPriority
  id: string
  appliedAt: Date
  applicant: ApplicantOnApplication
  project: ProjectOnApplication
  role: RoleOnApplication
}

export interface ApplicationsPaginated
  extends ApplicationPagination<Application> {}

export interface ApplicationOpen {
  id: string
  priority: number
  body: string
  status: ApplicationStatus
  appliedAt: Date
  applicantId: string
  projectId: string
  roleId: string
}

export interface ApplicationOpenPosition {
  id: string
  projectId: string
  roleId: string
  count: number
  skillId: string
}
