export interface UpdateStudentProfilePayload {
  studyTrackId: string
  competenceTrackId: string
  enrollmentYear: number
}

export interface UpdateStudentProfileGraduationsPayload {
  graduationDate: Date
  users: string[]
}
