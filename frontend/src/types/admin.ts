export interface Student {
  id: string
  firstName: string
  lastName: string
  email: string
  isAvailable: boolean
  coursesOnStudent: {
    course: {
      name: string
    }
  }[]
  studentProfile: {
    hasGraduated: boolean
    studyTrack: {
      fullName: string
    }
  }
}
