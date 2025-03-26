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
