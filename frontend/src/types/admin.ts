export interface Student {
  id: string
  username: string
  user: User
}

export interface User {
  coursesOnStudent: CoursesOnStudent[]
  firstName: string
  lastName: string
  isAvailable: boolean
  studentProfile: StudentProfile
}

export interface StudentProfile {
  hasGraduated: boolean
  studyTrack: StudyTrack
  graduationDate: Date
}

export interface StudyTrack {
  fullName: string
}

interface CoursesOnStudent {
  course: Course
}

interface Course {
  name: string
}

export interface User {
  id: string
  firstName: string
  lastName: string
  userGroup: string
}

export interface Role {
  id: string
  name: string
  type: string
}

export interface Skill {
  id: string
  name: string
  type: string
}

export interface CreateSkill {
  name: string
  type: string
}

export interface CoursePercents {
  intern: number
  intro: number
  advanced: number
  ict: number
}
