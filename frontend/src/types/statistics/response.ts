export interface DashboardDataResponseMap {
  projects: DashboardProjectCount
  availability: DashboardAvailability
  staff: DashboardStaff
}

export interface DashboardAvailability {
  available: number
  unavailable: number
}

export interface DashboardStaff {
  openApplicationCount: number
  vacancies: number
  intern: number
}

export interface DashboardProjectCount {
  COMPLETED: number
  ONGOING: number
  UPCOMING: number
  total: number
}
