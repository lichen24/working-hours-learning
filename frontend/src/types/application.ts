export interface Application {
  openPositionId: string
  body: string
  role: string
  priority: number
  note: string
}

export interface ExtendedApplication extends Application {
  courseName: string
  appliedAt: Date
  note: string
}
