export interface CompetenceTrack {
  id: string
  fullName: string
  shortName: string
}

export interface StudyTrack {
  id: string
  fullName: string
  shortName: string
}

export interface RegisterUser {
  firstName: string
  lastName: string
  email: string
  password: string
  studentId: string
  enrollmentYear: number
  studyTrackId: string
  competenceTrackId: string
}
