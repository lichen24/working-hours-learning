export interface ApplicationCreatePayload {
  openPositionId: string
  priority: number
  body: string
}

export interface ApplicationUpdatePayload {
  priority: number
  body: string
}
