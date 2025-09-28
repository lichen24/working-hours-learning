export interface ApplicationCreatePayload {
  openPositionId: string
  priority: number
  body: string
}

export interface ApplicationUpdatePayload {
  roleId: string
  priority: number
  body: string
}
